
import { Router } from 'express'
import { scheduleController } from '../controllers/scheduleController'

const router = Router()

// Get all active Vijayawada demo schedules
router.get('/', scheduleController.getAllSchedules)

// Get one schedule by its MongoDB ID
router.get('/:scheduleId', scheduleController.getScheduleById)

export default router
