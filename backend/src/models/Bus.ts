
import mongoose, { Schema, type Document } from 'mongoose'

export type BusType = 'ordinary' | 'metro' | 'express'

export type BusStatus = 'active' | 'inactive' | 'maintenance'

export interface IBus extends Document {
  busNumber: string
  route: mongoose.Types.ObjectId
  busType: BusType
  capacity: number
  status: BusStatus
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const busSchema = new Schema<IBus>(
  {
    busNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    route: {
      type: Schema.Types.ObjectId,
      ref: 'Route',
      required: true,
    },

    busType: {
      type: String,
      enum: ['ordinary', 'metro', 'express'],
      default: 'ordinary',
    },

    capacity: {
      type: Number,
      required: true,
      min: 1,
      default: 50,
    },

    status: {
      type: String,
      enum: ['active', 'inactive', 'maintenance'],
      default: 'active',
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

const Bus = mongoose.model<IBus>('Bus', busSchema)

export default Bus
