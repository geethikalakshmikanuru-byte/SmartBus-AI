
import type { Request, Response } from 'express'
import mongoose from 'mongoose'
import { etaService } from '../services/etaService'

export const etaController = {
  async getBusETA(req: Request, res: Response): Promise<void> {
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

      const eta = await etaService.getBusETA(busId)

      if (!eta) {
        res.status(404).json({
          success: false,
          message: 'No simulated ETA data found for this bus.',
        })
        return
      }

      res.status(200).json({
        success: true,
        message: 'Bus arrival estimate retrieved successfully.',
        data: eta,
      })
    } catch (error) {
      console.error('Bus ETA error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to calculate bus arrival estimate.',
      })
    }
  },
}
