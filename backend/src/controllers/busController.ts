
import type { Request, Response } from 'express'

import { busService } from '../services/busService'

export const busController = {
  // Get all active Vijayawada buses
  async getAllBuses(_req: Request, res: Response): Promise<void> {
    try {
      const buses = await busService.getAllBuses()

      res.status(200).json({
        success: true,
        message: 'Buses retrieved successfully.',
        count: buses.length,
        data: buses,
      })
    } catch (error) {
      console.error('Get buses error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to retrieve buses.',
      })
    }
  },

  // Get a bus using its bus number
 async getBusByNumber(req: Request, res: Response): Promise<void> {
  try {
    const busNumber = req.params.busNumber

    if (typeof busNumber !== 'string') {
      res.status(400).json({
        success: false,
        message: 'Invalid bus number.',
      })
      return
    }

    const bus = await busService.getBusByNumber(busNumber)
      res.status(200).json({
        success: true,
        message: 'Bus details retrieved successfully.',
        data: bus,
      })
    } catch (error) {
      console.error('Get bus details error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to retrieve bus details.',
      })
    }
  },

  // Search buses by bus number
  async searchBuses(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q

      if (typeof query !== 'string' || !query.trim()) {
        res.status(400).json({
          success: false,
          message: 'Please provide a bus number to search.',
        })
        return
      }

      const buses = await busService.searchBuses(query)

      res.status(200).json({
        success: true,
        message: 'Bus search completed.',
        count: buses.length,
        data: buses,
      })
    } catch (error) {
      console.error('Bus search error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to search buses.',
      })
    }
  },
}
