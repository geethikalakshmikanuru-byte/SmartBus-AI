
import type { Request, Response } from 'express'
import mongoose from 'mongoose'
import { stopService } from '../services/stopService'

export const stopController = {
  // Get all active Vijayawada stops
  async getAllStops(_req: Request, res: Response): Promise<void> {
    try {
      const stops = await stopService.getAllStops()

      res.status(200).json({
        success: true,
        message: 'Vijayawada bus stops retrieved successfully.',
        count: stops.length,
        data: stops,
      })
    } catch (error) {
      console.error('Get stops error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to retrieve bus stops.',
      })
    }
  },

  // Get a stop by MongoDB ID
  async getStopById(req: Request, res: Response): Promise<void> {
    try {
      const { stopId } = req.params

      if (
        typeof stopId !== 'string' ||
        !mongoose.Types.ObjectId.isValid(stopId)
      ) {
        res.status(400).json({
          success: false,
          message: 'Invalid bus stop ID.',
        })
        return
      }

      const stop = await stopService.getStopById(stopId)

      if (!stop) {
        res.status(404).json({
          success: false,
          message: 'Bus stop not found in Vijayawada demo coverage.',
        })
        return
      }

      res.status(200).json({
        success: true,
        message: 'Bus stop details retrieved successfully.',
        data: stop,
      })
    } catch (error) {
      console.error('Get stop details error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to retrieve bus stop details.',
      })
    }
  },

  // Search stops by name or alias
  async searchStops(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q

      if (typeof query !== 'string' || !query.trim()) {
        res.status(400).json({
          success: false,
          message: 'Please provide a bus stop name to search.',
        })
        return
      }

      const stops = await stopService.searchStops(query)

      res.status(200).json({
        success: true,
        message: 'Bus stop search completed.',
        count: stops.length,
        data: stops,
      })
    } catch (error) {
      console.error('Stop search error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to search bus stops.',
      })
    }
  },

  // Get upcoming simulated buses for a selected stop
  async getUpcomingBuses(req: Request, res: Response): Promise<void> {
    try {
      const { stopId } = req.params

      if (
        typeof stopId !== 'string' ||
        !mongoose.Types.ObjectId.isValid(stopId)
      ) {
        res.status(400).json({
          success: false,
          message: 'Invalid bus stop ID.',
        })
        return
      }

      const buses = await stopService.getUpcomingBuses(stopId)

      res.status(200).json({
        success: true,
        message: 'Upcoming simulated buses retrieved successfully.',
        count: buses.length,
        data: buses,
      })
    } catch (error) {
      console.error('Get upcoming buses error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to retrieve upcoming buses.',
      })
    }
  },
}
