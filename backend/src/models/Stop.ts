
import mongoose, { Schema, type Document } from 'mongoose'

export interface IStop extends Document {
  name: string
  nameTe: string
  nameHi: string
  aliases: string[]
  city: string
  latitude?: number
  longitude?: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const stopSchema = new Schema<IStop>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    nameTe: {
      type: String,
      default: '',
      trim: true,
    },

    nameHi: {
      type: String,
      default: '',
      trim: true,
    },

    aliases: {
      type: [String],
      default: [],
    },

    city: {
      type: String,
      default: 'Vijayawada',
      enum: ['Vijayawada'],
    },

    latitude: {
      type: Number,
      min: -90,
      max: 90,
    },

    longitude: {
      type: Number,
      min: -180,
      max: 180,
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

stopSchema.index({ name: 1, city: 1 })
stopSchema.index({ aliases: 1 })

const Stop = mongoose.model<IStop>('Stop', stopSchema)

export default Stop
