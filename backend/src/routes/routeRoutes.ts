
import { Router } from 'express'
import { routeController } from '../controllers/routeController'

const router = Router()

// Search routes
router.get('/search', routeController.searchRoutes)

// Get all active routes
router.get('/', routeController.getAllRoutes)

// Get a route by route number
router.get('/:routeNumber', routeController.getRouteByNumber)

export default router
