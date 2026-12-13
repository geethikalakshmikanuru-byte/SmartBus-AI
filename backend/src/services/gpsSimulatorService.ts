
import mongoose from 'mongoose'
import Bus from '../models/Bus'
import Route from '../models/Route'
import Stop from '../models/Stop'
import GPSLocation from '../models/GPSLocation'

const UPDATE_INTERVAL_MS = 5000
const SEGMENT_DURATION_MS = 60000

let simulatorTimer: ReturnType<typeof setInterval> | null = null
let isUpdating = false

async function updateBusLocation(bus: {
  _id: mongoose.Types.ObjectId
  route: mongoose.Types.ObjectId
}): Promise<void> {
  const route = await Route.findOne({
    _id: bus.route,
    city: 'Vijayawada',
    isActive: true,
  }).lean()

  if (!route || route.stops.length < 2) return

  const stops = await Stop.find({
    _id: { $in: route.stops },
    city: 'Vijayawada',
    isActive: true,
  }).lean()

  // Restore the route's original stop order.
  const orderedStops = route.stops
    .map((stopId) =>
      stops.find((stop) => stop._id.equals(stopId)),
    )
    .filter(
      (stop): stop is (typeof stops)[number] =>
        Boolean(
          stop &&
          typeof stop.latitude === 'number' &&
          typeof stop.longitude === 'number',
        ),
    )

  if (orderedStops.length < 2) return

  const now = Date.now()
  const cycleDuration = orderedStops.length * SEGMENT_DURATION_MS
  const elapsed = now % cycleDuration
  const segmentIndex = Math.floor(
    elapsed / SEGMENT_DURATION_MS,
  ) % (orderedStops.length - 1)

  const progress =
    (elapsed % SEGMENT_DURATION_MS) /
    SEGMENT_DURATION_MS

  const currentStop = orderedStops[segmentIndex]
  const nextStop = orderedStops[segmentIndex + 1]

  const latitude =
    currentStop.latitude! +
    (nextStop.latitude! - currentStop.latitude!) * progress

  const longitude =
    currentStop.longitude! +
    (nextStop.longitude! - currentStop.longitude!) * progress

  const speed = 20
  const estimatedArrivalMinutes = Math.max(
    1,
    Math.ceil(
      (SEGMENT_DURATION_MS * (1 - progress)) / 60000,
    ),
  )

  await GPSLocation.findOneAndUpdate(
    {
      bus: bus._id,
      route: route._id,
      isSimulated: true,
    },
    {
      $set: {
        latitude,
        longitude,
        speed,
        currentStop: currentStop._id,
        nextStop: nextStop._id,
        estimatedArrivalMinutes,
        isSimulated: true,
        recordedAt: new Date(),
      },
    },
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    },
  )
}

async function updateAllBusLocations(): Promise<void> {
  if (isUpdating || mongoose.connection.readyState !== 1) {
    return
  }

  isUpdating = true

  try {
    const buses = await Bus.find({
      isActive: true,
      status: 'active',
    })
      .select('_id route')
      .lean()

    for (const bus of buses) {
      await updateBusLocation(bus)
    }
  } catch (error) {
    console.error('GPS simulator update failed:', error)
  } finally {
    isUpdating = false
  }
}

export const gpsSimulatorService = {
  start(): void {
    if (simulatorTimer) return

    console.log('Starting simulated GPS service...')

    void updateAllBusLocations()

    simulatorTimer = setInterval(() => {
      void updateAllBusLocations()
    }, UPDATE_INTERVAL_MS)
  },

  stop(): void {
    if (simulatorTimer) {
      clearInterval(simulatorTimer)
      simulatorTimer = null
    }

    console.log('Simulated GPS service stopped.')
  },
}
