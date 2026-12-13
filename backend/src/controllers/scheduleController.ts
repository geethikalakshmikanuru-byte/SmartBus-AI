
import type { Request, Response } from 'express'
import mongoose from 'mongoose'
import Schedule from '../models/Schedule'

export const scheduleController = {
  async getAllSchedules(_req: Request, res: Response): Promise<void> {
    try {
      const schedules = await Schedule.find({ isActive: true })
        .populate({
          path: 'bus',
          match: { isActive: true },
          select: 'busNumber busType status',
        })
        .populate({
          path: 'route',
          match: { city: 'Vijayawada', isActive: true },
          select: 'routeNumber routeName startPoint endPoint city',
        })
        .sort({ departureTime: 1 })
        .lean()

      // Return only schedules whose bus and route are valid.
      const validSchedules = schedules.filter(
        (schedule) =>
          schedule.bus !== null &&
          schedule.route !== null,
      )

      res.status(200).json({
        success: true,
        message: 'Vijayawada bus schedules retrieved successfully.',
        count: validSchedules.length,
        data: validSchedules,
      })
    } catch (error) {
      console.error('Get schedules error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to retrieve bus schedules.',
      })
    }
  },

  async getScheduleById(req: Request, res: Response): Promise<void> {
    try {
      const { scheduleId } = req.params

      if (
        typeof scheduleId !== 'string' ||
        !mongoose.Types.ObjectId.isValid(scheduleId)
      ) {
        res.status(400).json({
          success: false,
          message: 'Invalid schedule ID.',
        })
        return
      }

      const schedule = await Schedule.findOne({
        _id: scheduleId,
        isActive: true,
      })
        .populate('bus', 'busNumber busType status')
        .populate('route', 'routeNumber routeName startPoint endPoint city')

      if (
        !schedule ||
        !schedule.bus ||
        !schedule.route
      ) {
        res.status(404).json({
          success: false,
          message: 'Active bus schedule not found.',
        })
        return
      }

      res.status(200).json({
        success: true,
        message: 'Bus schedule retrieved successfully.',
        data: schedule,
      })
    } catch (error) {
      console.error('Get schedule error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to retrieve bus schedule.',
      })
    }
  },
}
