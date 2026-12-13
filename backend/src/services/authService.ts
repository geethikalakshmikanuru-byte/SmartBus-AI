
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

import User, { type PreferredLanguage } from '../models/User'
import environment from '../config/environment'

export interface RegisterInput {
  fullName: string
  email: string
  mobileNumber: string
  password: string
  preferredLanguage: PreferredLanguage
}

export interface LoginInput {
  identifier: string
  password: string
}

function createToken(userId: string): string {
  return jwt.sign(
    { userId },
    environment.jwtSecret,
    { expiresIn: '1d' },
  )
}

function formatUser(user: {
  _id: unknown
  fullName: string
  email: string
  mobileNumber: string
  preferredLanguage: PreferredLanguage
  createdAt: Date
  updatedAt: Date
}) {
  return {
    id: String(user._id),
    fullName: user.fullName,
    email: user.email,
    mobileNumber: user.mobileNumber,
    preferredLanguage: user.preferredLanguage,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  }
}

export const authService = {
  async register(input: RegisterInput) {
    const fullName = input.fullName.trim()
    const email = input.email.trim().toLowerCase()
    const mobileNumber = input.mobileNumber.trim()

    const existingUser = await User.findOne({
      $or: [{ email }, { mobileNumber }],
    })

    if (existingUser) {
      throw new Error('An account with this email or mobile number already exists.')
    }

    const passwordHash = await bcrypt.hash(input.password, 12)

    const user = await User.create({
      fullName,
      email,
      mobileNumber,
      passwordHash,
      preferredLanguage: input.preferredLanguage,
    })

    return {
      user: formatUser(user),
      token: createToken(String(user._id)),
    }
  },

  async login(input: LoginInput) {
    const identifier = input.identifier.trim()

    const user = await User.findOne({
      $or: [
        { email: identifier.toLowerCase() },
        { mobileNumber: identifier },
      ],
    }).select('+passwordHash')

    if (!user) {
      throw new Error('Invalid email/mobile number or password.')
    }

    const passwordMatches = await bcrypt.compare(
      input.password,
      user.passwordHash,
    )

    if (!passwordMatches) {
      throw new Error('Invalid email/mobile number or password.')
    }

    return {
      user: formatUser(user),
      token: createToken(String(user._id)),
    }
  },
}
