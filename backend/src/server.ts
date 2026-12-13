
import app from './app'
import environment from './config/environment'
import {
  connectDatabase,
  disconnectDatabase,
} from './config/database'
import { gpsSimulatorService } from './services/gpsSimulatorService'

async function startServer(): Promise<void> {
  try {
    // Connect to MongoDB before starting services.
    await connectDatabase()

    // Start the simulated bus GPS updates.
    gpsSimulatorService.start()

    const server = app.listen(environment.port, () => {
      console.log('-----------------------------------')
      console.log(' SmartBus AI Backend')
      console.log('-----------------------------------')
      console.log(`Server: http://localhost:${environment.port}`)
      console.log(`Environment: ${environment.nodeEnv}`)
      console.log('City: Vijayawada')
      console.log('GPS Mode: Simulated')
      console.log('GPS Update Interval: 5 seconds')
      console.log('-----------------------------------')
    })

    async function shutdown(): Promise<void> {
      console.log('Shutting down SmartBus AI backend...')

      gpsSimulatorService.stop()

      server.close(async () => {
        try {
          await disconnectDatabase()
          process.exit(0)
        } catch (error) {
          console.error('Shutdown error:', error)
          process.exit(1)
        }
      })
    }

    process.on('SIGINT', () => {
      void shutdown()
    })

    process.on('SIGTERM', () => {
      void shutdown()
    })
  } catch (error) {
    console.error('Backend startup failed:', error)
    gpsSimulatorService.stop()
    process.exit(1)
  }
}

void startServer()
