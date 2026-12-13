
import express from 'express'
import cors from 'cors'

import environment from './config/environment'
import authRoutes from './routes/authRoutes'
import busRoutes from './routes/busRoutes'
import routeRoutes from './routes/routeRoutes'
import stopRoutes from './routes/stopRoutes'
import trackingRoutes from './routes/trackingRoutes'
import etaRoutes from './routes/etaRoutes'
import aiRoutes from './routes/aiRoutes'
import scheduleRoutes from './routes/scheduleRoutes'

const app = express()

// Enable frontend communication
app.use(
  cors({
    origin: environment.frontendUrl,
    credentials: true,
  }),
)

// Parse incoming JSON requests
app.use(express.json({ limit: '1mb' }))

// Parse URL-encoded requests
app.use(express.urlencoded({ extended: true }))

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'SmartBus AI backend is running.',
    city: 'Vijayawada',
    mode: 'simulated',
    timestamp: new Date().toISOString(),
  })
})

// Authentication APIs
app.use('/api/auth', authRoutes)

// Bus APIs
app.use('/api/buses', busRoutes)

// Route APIs
app.use('/api/routes', routeRoutes)

// Stop APIs
app.use('/api/stops', stopRoutes)

// Schedule APIs
app.use('/api/schedules', scheduleRoutes)

// Tracking APIs
app.use('/api/tracking', trackingRoutes)

// ETA APIs
app.use('/api/eta', etaRoutes)

// AI Assistant APIs
app.use('/api/ai', aiRoutes)



// Handle unknown API routes
app.use('/api', (_req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found.',
  })
})

export default app
