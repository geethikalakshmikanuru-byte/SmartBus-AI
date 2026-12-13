
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, LogOut, UserRound, Settings } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface ProfileMenuProps {
  userName: string
  email?: string
  onLogout: () => void
}

function ProfileMenu({
  userName,
  email,
  onLogout,
}: ProfileMenuProps) {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const initials = userName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Open profile menu"
        className="flex items-center gap-2 rounded-xl p-2 transition hover:bg-gray-100"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
          {initials || <UserRound size={20} />}
        </div>

        <span className="hidden max-w-32 truncate text-sm font-semibold text-gray-700 sm:block">
          {userName}
        </span>

        <ChevronDown size={17} className="text-gray-500" />
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close profile menu"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div className="absolute right-0 z-50 mt-2 w-64 rounded-xl border border-gray-100 bg-white p-3 shadow-xl">
            <div className="border-b border-gray-100 px-3 py-3">
              <p className="truncate text-sm font-semibold text-gray-800">
                {userName}
              </p>

              {email && (
                <p className="mt-1 truncate text-xs text-gray-500">
                  {email}
                </p>
              )}
            </div>

            <Link
              to="/settings"
              onClick={() => setIsOpen(false)}
              className="mt-2 flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
            >
              <Settings size={18} />
              {t('settings.title')}
            </Link>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false)
                onLogout()
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-600 transition hover:bg-red-50"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default ProfileMenu
