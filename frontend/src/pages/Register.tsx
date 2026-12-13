
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Phone, Lock, ArrowRight, BusFront } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import LanguageSelector from '../components/LanguageSelector'
import { authService } from '../services/authService'
import { languageService } from '../services/languageService'

function Register() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (
      !fullName.trim() ||
      !email.trim() ||
      !mobileNumber.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError('Please fill in all fields.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    setIsLoading(true)

    try {
      const response = await authService.register({
        fullName: fullName.trim(),
        email: email.trim(),
        mobileNumber: mobileNumber.trim(),
        password,
        preferredLanguage: languageService.getLanguage(),
      })

      if (!response.success) {
        throw new Error(response.message || 'Registration failed.')
      }

      if (response.token) {
        localStorage.setItem('smartbus-token', response.token)
        navigate('/')
      } else {
        navigate('/login', {
          state: { message: 'Registration successful. Please log in.' },
        })
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to create your account. Please try again.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="my-2 rounded-2xl border border-gray-100 bg-white p-5 shadow-lg sm:p-7">
      <div className="mb-6 flex justify-end">
        <LanguageSelector />
      </div>

      <div className="mb-7 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
          <BusFront size={34} />
        </div>

        <h2 className="mt-4 text-2xl font-bold text-gray-900">
          Create Your Account
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Join SmartBus AI Vijayawada
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-gray-700">
            Full Name
          </label>
          <div className="flex items-center rounded-xl border border-gray-200 px-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
            <User size={19} className="text-gray-400" />
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Enter your full name"
              className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
            Email Address
          </label>
          <div className="flex items-center rounded-xl border border-gray-200 px-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
            <Mail size={19} className="text-gray-400" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="mobileNumber" className="mb-2 block text-sm font-semibold text-gray-700">
            Mobile Number
          </label>
          <div className="flex items-center rounded-xl border border-gray-200 px-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
            <Phone size={19} className="text-gray-400" />
            <input
              id="mobileNumber"
              type="tel"
              autoComplete="tel"
              value={mobileNumber}
              onChange={(event) => setMobileNumber(event.target.value)}
              placeholder="Enter your mobile number"
              className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-semibold text-gray-700">
            Password
          </label>
          <div className="flex items-center rounded-xl border border-gray-200 px-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
            <Lock size={19} className="text-gray-400" />
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create a password"
              className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none"
              required
              minLength={8}
            />
          </div>
        </div>

        <div>
          <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-gray-700">
            Confirm Password
          </label>
          <div className="flex items-center rounded-xl border border-gray-200 px-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
            <Lock size={19} className="text-gray-400" />
            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Confirm your password"
              className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none"
              required
              minLength={8}
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? t('common.loading') : 'Create Account'}
          {!isLoading && <ArrowRight size={18} />}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-blue-700 hover:text-blue-800">
          {t('auth.login')}
        </Link>
      </p>
    </section>
  )
}

export default Register
