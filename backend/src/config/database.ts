
import mongoose from 'mongoose'

import environment from './environment'

export async function connectDatabase(): Promise<void> {
  try {
    await mongoose.connect(environment.mongoUri)

    console.log('MongoDB connected successfully.')
  } catch (error) {
    console.error('MongoDB connection failed:', error)
    throw error
  }
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect()
  console.log('MongoDB disconnected.')
}
