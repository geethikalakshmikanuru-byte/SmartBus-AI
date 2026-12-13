
import { Router } from 'express'

import { busController } from '../controllers/busController'

const router = Router()

// Search buses by bus number
router.get('/search', busController.searchBuses)

// Get all active buses
router.get('/', busController.getAllBuses)

// Get individual bus details
router.get('/:busNumber', busController.getBusByNumber)

export default router
