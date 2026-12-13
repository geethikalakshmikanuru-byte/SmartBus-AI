
import GPSLocation from '../models/GPSLocation'
import Bus from '../models/Bus'

const DEMO_AVERAGE_SPEED_KMH = 20

function calculateDistanceKm(
  latitude1: number,
  longitude1: number,
  latitude2: number,
  longitude2: number,
): number {
  const earthRadiusKm = 6371

  const toRadians = (degrees: number) =>
    (degrees * Math.PI) / 180

  const latitudeDifference = toRadians(
    latitude2 - latitude1,
  )

  const longitudeDifference = toRadians(
    longitude2 - longitude1,
  )

  const a =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(toRadians(latitude1)) *
      Math.cos(toRadians(latitude2)) *
      Math.sin(longitudeDifference / 2) ** 2

  const centralAngle =
    2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return earthRadiusKm * centralAngle
}

export const etaService = {
  async getBusETA(busId: string) {
    const bus = await Bus.findOne({
      _id: busId,
      isActive: true,
      status: 'active',
    })
      .populate({
        path: 'route',
        match: {
          city: 'Vijayawada',
          isActive: true,
        },
        populate: {
          path: 'stops',
        },
      })
      .lean()

    if (!bus || !bus.route) {
      return null
    }

    const location = await GPSLocation.findOne({
      bus: bus._id,
      route: bus.route._id,
      isSimulated: true,
    })
      .sort({ recordedAt: -1 })
      .populate('currentStop')
      .populate('nextStop')
      .lean()

    if (!location) {
      return null
    }

    const nextStop = location.nextStop as unknown as {
      latitude?: number
      longitude?: number
    } | null

    const hasNextStopCoordinates =
      nextStop !== null &&
      typeof nextStop?.latitude === 'number' &&
      typeof nextStop?.longitude === 'number'

    const distanceToNextStopKm = hasNextStopCoordinates
      ? calculateDistanceKm(
          location.latitude,
          location.longitude,
          nextStop.latitude!,
          nextStop.longitude!,
        )
      : null

    const speed =
      location.speed > 0
        ? location.speed
        : DEMO_AVERAGE_SPEED_KMH

    const arrivalMinutes =
      distanceToNextStopKm !== null
        ? Math.ceil((distanceToNextStopKm / speed) * 60)
        : null

    const populatedRoute = bus.route as unknown as {
      routeNumber: string
    }

    return {
      busNumber: bus.busNumber,
      routeNumber: populatedRoute.routeNumber,
      currentStop: location.currentStop,
      nextStop: location.nextStop,
      distanceToNextStopKm:
        distanceToNextStopKm === null
          ? null
          : Number(distanceToNextStopKm.toFixed(2)),
      estimatedArrivalMinutes: arrivalMinutes,
      estimatedArrivalText:
        arrivalMinutes === null
          ? 'Arrival estimate unavailable'
          : `${arrivalMinutes} minute${arrivalMinutes === 1 ? '' : 's'}`,
      simulatedSpeedKmh: speed,
      isSimulated: true,
      calculatedAt: new Date().toISOString(),
    }
  },
}
