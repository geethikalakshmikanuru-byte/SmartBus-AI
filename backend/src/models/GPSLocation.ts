
import mongoose, { Schema, type Document } from 'mongoose'

export interface IGPSLocation extends Document {
  bus: mongoose.Types.ObjectId
  route: mongoose.Types.ObjectId
  latitude: number
  longitude: number
  speed: number
  currentStop?: mongoose.Types.ObjectId
  nextStop?: mongoose.Types.ObjectId
  estimatedArrivalMinutes: number
  isSimulated: boolean
  recordedAt: Date
  createdAt: Date
  updatedAt: Date
}

const gpsLocationSchema = new Schema<IGPSLocation>(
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

    latitude: {
      type: Number,
      required: true,
      min: -90,
      max: 90,
    },

    longitude: {
      type: Number,
      required: true,
      min: -180,
      max: 180,
    },

    speed: {
      type: Number,
      default: 0,
      min: 0,
    },

    currentStop: {
      type: Schema.Types.ObjectId,
      ref: 'Stop',
    },

    nextStop: {
      type: Schema.Types.ObjectId,
      ref: 'Stop',
    },

    estimatedArrivalMinutes: {
      type: Number,
      default: 0,
      min: 0,
    },

    isSimulated: {
      type: Boolean,
      default: true,
    },

    recordedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
)

gpsLocationSchema.index({ bus: 1, recordedAt: -1 })

const GPSLocation = mongoose.model<IGPSLocation>(
  'GPSLocation',
  gpsLocationSchema,
)

export default GPSLocation
