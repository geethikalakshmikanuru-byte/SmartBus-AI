import type { Bus } from '../types/bus'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BusFront,
  MapPin,
  Clock3,
  Navigation,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import MapView from '../components/MapView'
import LoadingSpinner from '../components/LoadingSpinner'

import { trackingService } from '../services/trackingService'
import type { BusTrackingInfo } from '../services/trackingService'

function BusTracking() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { busId } = useParams<{ busId: string }>()

  const [tracking, setTracking] = useState<BusTrackingInfo | null>(null)
  const [route, setRoute] = useState<Bus | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadTracking() {
      if (!busId) {
        setError(t('common.noResults'))
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        setError('')

        const result = await trackingService.getBusTrackingDetails(busId)

        if (isMounted) {
          setRoute(result.route)
          setTracking(result.tracking)
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : t('common.error'),
          )
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    void loadTracking()

    return () => {
      isMounted = false
    }
  }, [busId, t])

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
      >
        <ArrowLeft size={18} />
        {t('common.back')}
      </button>

      <section>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Navigation size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {t('home.busTracking')}
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              {t('tracking.demoNotice')}
            </p>
          </div>
        </div>
      </section>

      {isLoading && (
        <LoadingSpinner message={t('common.loading')} />
      )}

      {error && !isLoading && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {!isLoading && tracking && (
        <>
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 text-gray-500">
                <BusFront size={18} />
                <span className="text-xs">{t('buses.busNumber')}</span>
              </div>
              <p className="mt-2 text-lg font-bold text-gray-900">
                {tracking.busNumber}
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 text-gray-500">
                <MapPin size={18} />
                <span className="text-xs">{t('buses.currentStop')}</span>
              </div>
              <p className="mt-2 text-lg font-bold text-gray-900">
                {tracking.currentStop}
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 text-gray-500">
                <Clock3 size={18} />
                <span className="text-xs">{t('buses.arrivalTime')}</span>
              </div>
              <p className="mt-2 text-lg font-bold text-blue-700">
                {tracking.estimatedArrivalMinutes} {t('buses.minutes')}
              </p>
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-gray-900">
                {t('tracking.liveLocation')}
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {t('tracking.demoNotice')}
              </p>
            </div>

            <MapView
                busLocation={tracking.simulatedLocation}
                routeCoordinates={[]}
                busNumber={tracking.busNumber}
                height="420px"
            />
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-bold text-gray-900">
              {t('tracking.routeDetails')}
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs text-gray-500">
                  {t('buses.startingPoint')}
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  {route?.startingPoint ?? t('common.notAvailable')}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs text-gray-500">
                  {t('buses.destination')}
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  {route?.destination ?? t('common.notAvailable')}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs text-gray-500">
                  {t('buses.nextStop')}
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  {tracking.nextStop}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs text-gray-500">
                  {t('tracking.lastUpdated')}
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  {tracking.simulatedLocation.updatedAt
                    ? new Date(
                        tracking.simulatedLocation.updatedAt,
                      ).toLocaleString()
                    : t('common.notAvailable')}
                </p>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  )
}

export default BusTracking
