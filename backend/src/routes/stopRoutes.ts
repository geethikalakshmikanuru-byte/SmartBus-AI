
import { Router } from 'express'
import { stopController } from '../controllers/stopController'

const router = Router()

// Search bus stops
router.get('/search', stopController.searchStops)

// Get all active bus stops
router.get('/', stopController.getAllStops)

// Get upcoming buses at a selected stop
router.get('/:stopId/upcoming-buses', stopController.getUpcomingBuses)

// Get a stop by its ID
router.get('/:stopId', stopController.getStopById)

export default router
