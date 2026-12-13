
import { Router } from 'express'

import { authController } from '../controllers/authController'

const router = Router()

// Register a new user
router.post('/register', authController.register)

// Login using email or mobile number
router.post('/login', authController.login)

// Logout
router.post('/logout', authController.logout)

export default router
