
import { Router } from 'express'
import { aiController } from '../controllers/aiController'

const router = Router()

// Process an AI assistant query
router.post('/query', aiController.processQuery)

export default router
