
import GPSLocation from '../models/GPSLocation'
import Bus from '../models/Bus'

export const trackingService = {
  // Get the latest simulated location of a bus
  async getLatestBusLocation(busId: string) {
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

    return {
      busNumber: bus.busNumber,
      route: bus.route,
      location: {
        latitude: location.latitude,
        longitude: location.longitude,
        speed: location.speed,
        currentStop: location.currentStop,
        nextStop: location.nextStop,
        estimatedArrivalMinutes:
          location.estimatedArrivalMinutes,
        isSimulated: location.isSimulated,
        recordedAt: location.recordedAt,
      },
    }
  },

  // Get all buses with available simulated GPS locations
  async getAllTrackedBuses() {
    const locations = await GPSLocation.find({
      isSimulated: true,
    })
      .sort({ recordedAt: -1 })
      .populate({
        path: 'bus',
        match: {
          isActive: true,
          status: 'active',
        },
      })
      .populate({
        path: 'route',
        match: {
          city: 'Vijayawada',
          isActive: true,
        },
      })
      .populate('currentStop')
      .populate('nextStop')
      .lean()

    return locations.filter(
      (location) => location.bus && location.route,
    )
  },
}
