
import Bus from '../models/Bus'

export const busService = {
  // Get all active Vijayawada buses
  async getAllBuses() {
    return Bus.find({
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
      .sort({ busNumber: 1 })
      .lean()
  },

  // Find a bus using its bus number
  async getBusByNumber(busNumber: string) {
    const bus = await Bus.findOne({
      busNumber: busNumber.trim(),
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

    return bus
  },

  // Search buses by bus number
  async searchBuses(query: string) {
    const searchTerm = query.trim()

    if (!searchTerm) {
      return []
    }

    return Bus.find({
      busNumber: {
        $regex: searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        $options: 'i',
      },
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
      .sort({ busNumber: 1 })
      .lean()
  },
}
