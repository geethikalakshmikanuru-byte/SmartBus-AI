
import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, BusFront, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import SearchBar from '../components/SearchBar'
import BusCard from '../components/BusCard'
import LoadingSpinner from '../components/LoadingSpinner'

import { busService } from '../services/busService'
import { stopService } from '../services/stopService'

import type { Bus } from '../types/bus'
import type { BusStop, UpcomingBus } from '../types/stop'

function NextBuses() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const initialQuery = searchParams.get('query') || ''

  const [query, setQuery] = useState(initialQuery)
  const [selectedStop, setSelectedStop] = useState<BusStop | null>(null)
  const [stops, setStops] = useState<BusStop[]>([])
  const [availableStops, setAvailableStops] = useState<BusStop[]>([])
  const [buses, setBuses] = useState<Bus[]>([])
  const [upcomingBuses, setUpcomingBuses] = useState<UpcomingBus[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSearch(value: string) {
    const trimmedQuery = value.trim()

    setQuery(value)
    setSelectedStop(null)
    setStops([])
    setBuses([])
    setUpcomingBuses([])
    setError('')

    if (!trimmedQuery) return

    setIsLoading(true)

    try {
      const stopResult = await stopService.searchStops(trimmedQuery)

      setStops(stopResult.stops)

      if (stopResult.stops.length > 0) {
        const stop = stopResult.stops[0]
        setSelectedStop(stop)

        const upcoming = await stopService.getUpcomingBuses(stop.id)
        setUpcomingBuses(upcoming)
      } else {
        const busResult = await busService.searchBuses(trimmedQuery)
        setBuses(busResult.buses)
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t('common.error'),
      )
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let isMounted = true

    async function loadAvailableStops() {
      try {
        const result = await stopService.getAllStops()

        if (isMounted) {
          setAvailableStops(result)
        }
      } catch {
        // Autocomplete is optional; normal search remains available.
      }
    }

    void loadAvailableStops()

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    if (initialQuery) {
      void handleSearch(initialQuery)
    }
  }, [])

  const searchSuggestions = availableStops.map((stop) => ({
    id: stop.id,
    label: stop.stopName,
    aliases: stop.alternateNames || [],
  }))

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
      >
        <ArrowLeft size={18} />
        {t('common.backHome')}
      </button>

      <section>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <BusFront size={26} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {t('home.nextBuses')}
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              {t('stops.searchDescription')}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <SearchBar
            initialValue={query}
            onSearch={handleSearch}
            suggestions={searchSuggestions}
          />
        </div>
      </section>

      {isLoading && (
        <LoadingSpinner message={t('common.loading')} />
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {!isLoading && selectedStop && (
        <section className="space-y-4">
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
            <p className="text-xs font-medium text-blue-600">
              {t('stops.selectedStop')}
            </p>

            <h2 className="mt-1 flex items-center gap-2 text-lg font-bold text-gray-900">
              <MapPin size={19} className="text-blue-700" />
              {selectedStop.stopName}
            </h2>

            {selectedStop.area && (
              <p className="mt-1 text-sm text-gray-600">
                {selectedStop.area}, Vijayawada
              </p>
            )}
          </div>

          <h2 className="text-lg font-bold text-gray-900">
            {t('stops.upcomingBuses')}
          </h2>

          {upcomingBuses.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {upcomingBuses.map((bus) => (
                <article
                  key={bus.busId}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-bold text-gray-900">
                      {bus.busNumber}
                    </h3>

                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      {bus.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-gray-600">
                    {bus.routeName}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {t('buses.destination')}: {bus.destination}
                  </p>

                  <p className="mt-4 text-sm font-semibold text-blue-700">
                    {bus.estimatedArrivalMinutes} {t('buses.minutes')}
                  </p>

                  <button
                    type="button"
                    onClick={() => navigate(`/tracking/${bus.busId}`)}
                    className="mt-4 w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                  >
                    {t('buses.trackBus')}
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-gray-200 bg-white p-5 text-sm text-gray-500">
              {t('stops.noUpcomingBuses')}
            </p>
          )}
        </section>
      )}

      {!isLoading && buses.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">
            {t('buses.searchResults')}
          </h2>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {buses.map((bus) => (
              <BusCard
                key={bus.id}
                bus={bus}
                onViewDetails={(selectedBus) =>
                  navigate(`/bus/${selectedBus.id}`)
                }
                onTrackBus={(selectedBus) =>
                  navigate(`/tracking/${selectedBus.id}`)
                }
              />
            ))}
          </div>
        </section>
      )}

      {!isLoading &&
        query.trim() &&
        stops.length === 0 &&
        buses.length === 0 &&
        !error && (
          <p className="rounded-xl border border-gray-200 bg-white p-5 text-sm text-gray-500">
            {t('common.noResults')}
          </p>
        )}
    </div>
  )
}

export default NextBuses
