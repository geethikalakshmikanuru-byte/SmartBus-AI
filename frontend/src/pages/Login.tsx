
import { useState, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { BusFront, Mail, Lock, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import LanguageSelector from '../components/LanguageSelector'
import { authService } from '../services/authService'

function Login() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (!identifier.trim() || !password) {
      setError(t('auth.requiredFields'))
      return
    }

    setIsLoading(true)

    try {
      const response = await authService.login({
        identifier: identifier.trim(),
        password,
      })

      if (!response.success) {
        throw new Error(response.message || t('auth.loginFailed'))
      }

      if (response.token) {
        localStorage.setItem('smartbus-token', response.token)
      }

      navigate('/')
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t('auth.loginFailed'),
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="my-2 w-full rounded-2xl border border-gray-100 bg-white p-6 shadow-lg sm:p-8">
      <div className="mb-6 flex justify-end">
        <LanguageSelector />
      </div>

      <div className="mb-7 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
          <BusFront size={34} />
        </div>

        <h2 className="mt-4 text-2xl font-bold text-gray-900">
          {t('auth.welcome')}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {t('auth.loginSubtitle')}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="identifier"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            {t('auth.emailOrMobile')}
          </label>

          <div className="flex items-center rounded-xl border border-gray-200 px-3 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
            <Mail size={19} className="text-gray-400" />

            <input
              id="identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              placeholder={t('auth.emailOrMobile')}
              className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            {t('auth.password')}
          </label>

          <div className="flex items-center rounded-xl border border-gray-200 px-3 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
            <Lock size={19} className="text-gray-400" />

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={t('auth.password')}
              className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none"
              required
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? t('common.loading') : t('auth.login')}
          {!isLoading && <ArrowRight size={18} />}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        {t('auth.noAccount')}{' '}
        <Link
          to="/register"
          className="font-semibold text-blue-700 hover:text-blue-800"
        >
          {t('auth.signUp')}
        </Link>
      </p>
    </section>
  )
}

export default Login
