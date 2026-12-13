
import Stop from '../models/Stop'
import Route from '../models/Route'
import Schedule from '../models/Schedule'
import GPSLocation from '../models/GPSLocation'

const DEMO_AVERAGE_SPEED_KMH = 20

function calculateDistanceKm(
  latitude1: number,
  longitude1: number,
  latitude2: number,
  longitude2: number,
): number {
  const earthRadiusKm = 6371
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180

  const latitudeDifference = toRadians(latitude2 - latitude1)
  const longitudeDifference = toRadians(longitude2 - longitude1)

  const a =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(toRadians(latitude1)) *
      Math.cos(toRadians(latitude2)) *
      Math.sin(longitudeDifference / 2) ** 2

  return (
    earthRadiusKm *
    2 *
    Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  )
}

export const stopService = {
  // Get all active Vijayawada bus stops
  async getAllStops() {
    return Stop.find({
      city: 'Vijayawada',
      isActive: true,
    })
      .sort({ name: 1 })
      .lean()
  },

  // Find a stop by its MongoDB ID
  async getStopById(stopId: string) {
    return Stop.findOne({
      _id: stopId,
      city: 'Vijayawada',
      isActive: true,
    }).lean()
  },

  // Search stops by name, Telugu name, Hindi name or aliases
  async searchStops(query: string) {
    const searchTerm = query.trim()

    if (!searchTerm) {
      return []
    }

    const escapedTerm = searchTerm.replace(
      /[.*+?^${}()|[\]\\]/g,
      '\\$&',
    )

    const searchRegex = {
      $regex: escapedTerm,
      $options: 'i',
    }

    return Stop.find({
      city: 'Vijayawada',
      isActive: true,
      $or: [
        { name: searchRegex },
        { nameTe: searchRegex },
        { nameHi: searchRegex },
        { aliases: searchRegex },
      ],
    })
      .sort({ name: 1 })
      .lean()
  },

  // Find active buses approaching a selected Vijayawada stop
  async getUpcomingBuses(stopId: string) {
    const selectedStop = await Stop.findOne({
      _id: stopId,
      city: 'Vijayawada',
      isActive: true,
    }).lean()

    if (!selectedStop) {
      return []
    }

    const matchingRoutes = await Route.find({
      city: 'Vijayawada',
      isActive: true,
      stops: selectedStop._id,
    }).lean()

    if (matchingRoutes.length === 0) {
      return []
    }

    const routeIds = matchingRoutes.map((route) => route._id)

    const schedules = await Schedule.find({
      route: { $in: routeIds },
      isActive: true,
    })
      .populate({
        path: 'bus',
        match: {
          isActive: true,
          status: 'active',
        },
        select: 'busNumber status isActive',
      })
      .populate({
        path: 'route',
        match: {
          city: 'Vijayawada',
          isActive: true,
        },
        populate: {
          path: 'stops',
          select: 'name latitude longitude city isActive',
        },
      })
      .lean()

    const upcomingBuses = []

    for (const schedule of schedules) {
      const bus = schedule.bus as unknown as {
        _id: { toString(): string }
        busNumber: string
        status: string
        isActive: boolean
      } | null

      const route = schedule.route as unknown as {
        _id: { toString(): string }
        routeName: string
        endPoint: string
        stops: Array<{
          _id: { toString(): string }
          name: string
          latitude?: number
          longitude?: number
          isActive: boolean
        }>
      } | null

      if (!bus || !route) {
        continue
      }

      const orderedStops = route.stops || []

      const targetStopIndex = orderedStops.findIndex(
        (stop) => stop._id.toString() === selectedStop._id.toString(),
      )

      if (targetStopIndex < 0) {
        continue
      }

      const location = await GPSLocation.findOne({
        bus: bus._id,
        route: route._id,
        isSimulated: true,
      })
        .sort({ recordedAt: -1 })
        .lean()

      if (!location) {
        continue
      }

      const nextStopIndex = orderedStops.findIndex(
        (stop) =>
          location.nextStop?.toString() === stop._id.toString(),
      )

      if (nextStopIndex < 0 || targetStopIndex < nextStopIndex) {
        continue
      }

      const nextStop = orderedStops[nextStopIndex]

      if (
        typeof nextStop.latitude !== 'number' ||
        typeof nextStop.longitude !== 'number'
      ) {
        continue
      }

      let remainingDistanceKm = calculateDistanceKm(
        location.latitude,
        location.longitude,
        nextStop.latitude,
        nextStop.longitude,
      )

      let hasValidCoordinates = true

      for (
        let index = nextStopIndex;
        index < targetStopIndex;
        index += 1
      ) {
        const fromStop = orderedStops[index]
        const toStop = orderedStops[index + 1]

        if (
          typeof fromStop.latitude !== 'number' ||
          typeof fromStop.longitude !== 'number' ||
          typeof toStop.latitude !== 'number' ||
          typeof toStop.longitude !== 'number'
        ) {
          hasValidCoordinates = false
          break
        }

        remainingDistanceKm += calculateDistanceKm(
          fromStop.latitude,
          fromStop.longitude,
          toStop.latitude,
          toStop.longitude,
        )
      }

      if (!hasValidCoordinates) {
        continue
      }

      const speed =
        location.speed > 0
          ? location.speed
          : DEMO_AVERAGE_SPEED_KMH

      const estimatedArrivalMinutes = Math.max(
        1,
        Math.ceil((remainingDistanceKm / speed) * 60),
      )

      upcomingBuses.push({
        busId: bus._id.toString(),
        busNumber: bus.busNumber,
        routeName: route.routeName,
        destination: route.endPoint,
        estimatedArrivalMinutes,
        status:
          estimatedArrivalMinutes <= 2
            ? 'arriving'
            : 'on-time',
      })
    }

    return upcomingBuses.sort(
      (first, second) =>
        first.estimatedArrivalMinutes -
        second.estimatedArrivalMinutes,
    )
  },
}
