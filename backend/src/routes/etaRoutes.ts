
import { Router } from 'express'
import { etaController } from '../controllers/etaController'

const router = Router()

// Get the estimated arrival time for a bus
router.get('/:busId', etaController.getBusETA)

export default router
