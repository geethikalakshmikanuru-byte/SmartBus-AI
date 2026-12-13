
import mongoose, { Schema, type Document } from 'mongoose'

export interface IRoute extends Document {
  routeNumber: string
  routeName: string
  startPoint: string
  endPoint: string
  stops: mongoose.Types.ObjectId[]
  distance: number
  estimatedDuration: number
  city: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const routeSchema = new Schema<IRoute>(
  {
    routeNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    routeName: {
      type: String,
      required: true,
      trim: true,
    },

    startPoint: {
      type: String,
      required: true,
      trim: true,
    },

    endPoint: {
      type: String,
      required: true,
      trim: true,
    },

    stops: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Stop',
      },
    ],

    distance: {
      type: Number,
      required: true,
      min: 0,
    },

    estimatedDuration: {
      type: Number,
      required: true,
      min: 1,
    },

    city: {
      type: String,
      default: 'Vijayawada',
      enum: ['Vijayawada'],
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

const Route = mongoose.model<IRoute>('Route', routeSchema)

export default Route
