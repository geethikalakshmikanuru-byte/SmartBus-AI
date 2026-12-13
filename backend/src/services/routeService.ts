
import Route from '../models/Route'

export const routeService = {
  // Get all active Vijayawada city routes
  async getAllRoutes() {
    return Route.find({
      city: 'Vijayawada',
      isActive: true,
    })
      .populate('stops')
      .sort({ routeNumber: 1 })
      .lean()
  },

  // Find a route using its route number
  async getRouteByNumber(routeNumber: string) {
    return Route.findOne({
      routeNumber: routeNumber.trim(),
      city: 'Vijayawada',
      isActive: true,
    })
      .populate('stops')
      .lean()
  },

  // Search routes by route number or route name
  async searchRoutes(query: string) {
    const searchTerm = query.trim()

    if (!searchTerm) {
      return []
    }

    const escapedTerm = searchTerm.replace(
      /[.*+?^${}()|[\]\\]/g,
      '\\$&',
    )

    return Route.find({
      city: 'Vijayawada',
      isActive: true,
      $or: [
        {
          routeNumber: {
            $regex: escapedTerm,
            $options: 'i',
          },
        },
        {
          routeName: {
            $regex: escapedTerm,
            $options: 'i',
          },
        },
        {
          startPoint: {
            $regex: escapedTerm,
            $options: 'i',
          },
        },
        {
          endPoint: {
            $regex: escapedTerm,
            $options: 'i',
          },
        },
      ],
    })
      .populate('stops')
      .sort({ routeNumber: 1 })
      .lean()
  },
}
