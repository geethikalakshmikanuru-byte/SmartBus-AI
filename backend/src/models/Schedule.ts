
import mongoose, { Schema, type Document } from 'mongoose'

export interface ISchedule extends Document {
  bus: mongoose.Types.ObjectId
  route: mongoose.Types.ObjectId
  departureTime: string
  arrivalTime: string
  operatingDays: string[]
  frequencyMinutes: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const scheduleSchema = new Schema<ISchedule>(
  {
    bus: {
      type: Schema.Types.ObjectId,
      ref: 'Bus',
      required: true,
    },

    route: {
      type: Schema.Types.ObjectId,
      ref: 'Route',
      required: true,
    },

    departureTime: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):[0-5]\d$/,
    },

    arrivalTime: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):[0-5]\d$/,
    },

    operatingDays: {
      type: [String],
      enum: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      default: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
    },

    frequencyMinutes: {
      type: Number,
      required: true,
      min: 1,
      default: 30,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
)

const Schedule = mongoose.model<ISchedule>(
  'Schedule',
  scheduleSchema,
)

export default Schedule
