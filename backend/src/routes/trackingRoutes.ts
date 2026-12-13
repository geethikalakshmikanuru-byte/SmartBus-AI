
import { Router } from 'express'
import { trackingController } from '../controllers/trackingController'

const router = Router()

// Get all buses with simulated GPS locations
router.get('/', trackingController.getAllTrackedBuses)

// Get a specific bus's simulated location
router.get('/:busId', trackingController.getBusLocation)

export default router
