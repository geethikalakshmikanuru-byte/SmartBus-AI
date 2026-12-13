
import type { Request, Response } from 'express'
import { routeService } from '../services/routeService'

export const routeController = {
  // Get all active Vijayawada routes
  async getAllRoutes(_req: Request, res: Response): Promise<void> {
    try {
      const routes = await routeService.getAllRoutes()

      res.status(200).json({
        success: true,
        message: 'Vijayawada routes retrieved successfully.',
        count: routes.length,
        data: routes,
      })
    } catch (error) {
      console.error('Get routes error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to retrieve routes.',
      })
    }
  },

  // Get a route by route number
  
async getRouteByNumber(req: Request, res: Response): Promise<void> {
  try {
    const routeNumber = req.params.routeNumber

    if (typeof routeNumber !== 'string') {
      res.status(400).json({
        success: false,
        message: 'Invalid route number.',
      })
      return
    }

    const route = await routeService.getRouteByNumber(routeNumber)

    if (!route) {
      res.status(404).json({
        success: false,
        message: 'Route not found in Vijayawada demo coverage.',
      })
      return
    }

    res.status(200).json({
      success: true,
      message: 'Route details retrieved successfully.',
      data: route,
    })
  } catch (error) {
    console.error('Get route details error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to retrieve route details.',
    })
  }
},


  // Search routes
  async searchRoutes(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q

      if (typeof query !== 'string' || !query.trim()) {
        res.status(400).json({
          success: false,
          message: 'Please provide a route number or name to search.',
        })
        return
      }

      const routes = await routeService.searchRoutes(query)

      res.status(200).json({
        success: true,
        message: 'Route search completed.',
        count: routes.length,
        data: routes,
      })
    } catch (error) {
      console.error('Route search error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to search routes.',
      })
    }
  },
}
