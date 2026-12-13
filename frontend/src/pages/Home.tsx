
import { useNavigate } from 'react-router-dom'
import {
  BusFront,
  MapPin,
  Navigation,
  ShieldAlert,
  Wrench,
  Fuel,
  Bot,
  ArrowRight,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import SearchBar from '../components/SearchBar'
import EmergencyCard from '../components/EmergencyCard'

function Home() {
  const { t } = useTranslation()
  const navigate = useNavigate()


  function handleSearch(query: string) {
    const trimmedQuery = query.trim()

    if (!trimmedQuery) return

    

    navigate(`/next-buses?query=${encodeURIComponent(trimmedQuery)}`)
  }

  const features = [
    {
      title: t('home.nextBuses'),
      description: t('home.nextBusesDescription'),
      icon: BusFront,
      path: '/next-buses',
      color: 'bg-blue-50 text-blue-700',
    },
    {
      title: t('home.busTracking'),
      description: t('home.busTrackingDescription'),
      icon: Navigation,
      path: '/tracking',
      color: 'bg-indigo-50 text-indigo-700',
    },
    {
      title: t('ai.title'),
      description: t('ai.subtitle'),
      icon: Bot,
      path: '/ai',
      color: 'bg-purple-50 text-purple-700',
    },
    {
      title: t('home.nearbyMechanics'),
      description: t('home.mechanicsDescription'),
      icon: Wrench,
      path: '/mechanics',
      color: 'bg-orange-50 text-orange-700',
    },
    {
      title: t('home.petrolBunks'),
      description: t('home.petrolBunksDescription'),
      icon: Fuel,
      path: '/petrol-bunks',
      color: 'bg-green-50 text-green-700',
    },
    {
      title: t('common.settings'),
      description: t('settings.subtitle'),
      icon: MapPin,
      path: '/settings',
      color: 'bg-gray-100 text-gray-700',
    },
  ]

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-blue-800 to-blue-600 p-6 text-white shadow-md sm:p-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-100">
            {t('home.welcome')}
          </p>

          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">
            SmartBus AI
          </h1>

          <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">
            {t('home.subtitle')}
          </p>

          <div className="mt-6">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900">
            {t('home.exploreSmartBus')}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {t('home.exploreDescription')}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <button
                key={feature.path}
                type="button"
                onClick={() => navigate(feature.path)}
                className="group flex min-h-40 items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
              >
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${feature.color}`}>
                  <Icon size={24} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-5 text-gray-500">
                    {feature.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
                    {t('common.explore')}
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-gray-900">
          {t('home.emergencyContacts')}
        </h2>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <EmergencyCard />

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700">
                <MapPin size={23} />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  {t('home.vijayawadaCoverage')}
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-600">
                  {t('home.vijayawadaCoverageDescription')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-white p-4 text-center text-xs text-gray-500">
        <ShieldAlert size={16} className="text-blue-600" />
        {t('tracking.demoNotice')}
      </div>
    </div>
  )
}

export default Home
