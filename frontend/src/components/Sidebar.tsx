
import { NavLink } from 'react-router-dom'
import {
  Home,
  BusFront,
  MapPin,
  MessageCircle,
  Settings,
  Wrench,
  Fuel,
  X,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { t } = useTranslation()

  const menuItems = [
    { label: t('common.home'), path: '/', icon: Home },
    { label: t('home.nextBuses'), path: '/next-buses', icon: BusFront },
    { label: t('common.tracking'), path: '/tracking', icon: MapPin },
    { label: t('common.aiAssistant'), path: '/ai', icon: MessageCircle },
    { label: t('nearby.mechanics'), path: '/mechanics', icon: Wrench },
    { label: t('nearby.petrolBunks'), path: '/petrol-bunks', icon: Fuel },
    { label: t('settings.title'), path: '/settings', icon: Settings },
  ]

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed bottom-0 left-0 top-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5">
          <span className="text-lg font-bold text-blue-800">
            SmartBus AI
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto p-4">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-blue-700'
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="border-t border-gray-100 p-4">
          <p className="text-xs text-gray-400">
            SmartBus AI · Vijayawada
          </p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
