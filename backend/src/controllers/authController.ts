
import type { Request, Response } from 'express'

import { authService } from '../services/authService'

export const authController = {
  async register(req: Request, res: Response): Promise<void> {
    try {
      const {
        fullName,
        email,
        mobileNumber,
        password,
        preferredLanguage,
      } = req.body

      if (
        !fullName ||
        !email ||
        !mobileNumber ||
        !password ||
        !preferredLanguage
      ) {
        res.status(400).json({
          success: false,
          message: 'All registration fields are required.',
        })
        return
      }

      if (typeof password !== 'string' || password.length < 8) {
        res.status(400).json({
          success: false,
          message: 'Password must contain at least 8 characters.',
        })
        return
      }

      if (!['en', 'te', 'hi'].includes(preferredLanguage)) {
        res.status(400).json({
          success: false,
          message: 'Unsupported preferred language.',
        })
        return
      }

      const result = await authService.register({
        fullName,
        email,
        mobileNumber,
        password,
        preferredLanguage,
      })

      res.status(201).json({
        success: true,
        message: 'Account created successfully.',
        user: result.user,
        token: result.token,
      })
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes('already exists')
      ) {
        res.status(409).json({
          success: false,
          message: error.message,
        })
        return
      }

      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 11000
      ) {
        res.status(409).json({
          success: false,
          message: 'Email or mobile number is already registered.',
        })
        return
      }

      console.error('Registration error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to create your account. Please try again.',
      })
    }
  },

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { identifier, password } = req.body

      if (
        typeof identifier !== 'string' ||
        !identifier.trim() ||
        typeof password !== 'string' ||
        !password
      ) {
        res.status(400).json({
          success: false,
          message: 'Email/mobile number and password are required.',
        })
        return
      }

      const result = await authService.login({
        identifier,
        password,
      })

      res.status(200).json({
        success: true,
        message: 'Login successful.',
        user: result.user,
        token: result.token,
      })
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.startsWith('Invalid email')
      ) {
        res.status(401).json({
          success: false,
          message: error.message,
        })
        return
      }

      console.error('Login error:', error)

      res.status(500).json({
        success: false,
        message: 'Unable to log in. Please try again.',
      })
    }
  },

  async logout(_req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      message: 'Logout successful.',
    })
  },
}
