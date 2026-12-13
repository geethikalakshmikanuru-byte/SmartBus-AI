
import type { Request, Response } from 'express'
import mongoose from 'mongoose'
import { trackingService } from '../services/trackingService'

export const trackingController = {
  // Get the latest simulated location of a bus
  async getBusLocation(req: Request, res: Response): Promise<void> {
    try {
      const { busId } = req.params

      if (
        typeof busId !== 'string' ||
        !mongoose.Types.ObjectId.isValid(busId)
      ) {
        res.status(400).json({
          success: false,
          message: 'Invalid bus ID.',
        })
        return
      }

      const tracking = await trackingService.getLatestBusLocation(busId)

      if (!tracking) {
        res.status(404).json({
          success: false,
          message: 'No simulated tracking data found for this bus.',
        })
        return
      }

      res.status(200).json({
        success: true,
        message: 'Simulated bus location retrieved successfully.',
        data: tracking,
      })
    } catch (error) {
      console.error('Bus tracking error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to retrieve bus tracking information.',
      })
    }
  },

  // Get all buses with simulated GPS locations
  async getAllTrackedBuses(
    _req: Request,
    res: Response,
  ): Promise<void> {
    try {
      const buses = await trackingService.getAllTrackedBuses()

      res.status(200).json({
        success: true,
        message: 'Simulated tracking information retrieved successfully.',
        count: buses.length,
        data: buses,
      })
    } catch (error) {
      console.error('All bus tracking error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to retrieve tracking information.',
      })
    }
  },
}
