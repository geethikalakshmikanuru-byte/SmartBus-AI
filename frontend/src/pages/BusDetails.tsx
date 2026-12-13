
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, BusFront, Clock3, MapPin, Navigation } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import BusDetailsCard from '../components/BusDetailsCard'
import LoadingSpinner from '../components/LoadingSpinner'

import { busService } from '../services/busService'
import { etaService } from '../services/etaService'

import type { Bus } from '../types/bus'
import type { BusETA } from '../services/etaService'

function BusDetails() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { busId } = useParams<{ busId: string }>()

  const [bus, setBus] = useState<Bus | null>(null)
  const [eta, setEta] = useState<BusETA | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [etaError, setEtaError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadBusDetails() {
      if (!busId) {
        setError(t('common.noResults'))
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        setError('')
        setEtaError('')
        setEta(null)

        const result = await busService.getBusById(busId)

        if (!isMounted) return

        setBus(result)

        try {
          const etaResult = await etaService.getBusETA(busId)

          if (isMounted) {
            setEta(etaResult)
          }
        } catch (err) {
          if (isMounted) {
            setEtaError(
              err instanceof Error
                ? err.message
                : 'ETA information is currently unavailable.',
            )
          }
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

    void loadBusDetails()

    return () => {
      isMounted = false
    }
  }, [busId, t])

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
      >
        <ArrowLeft size={18} />
        {t('common.back')}
      </button>

      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
          <BusFront size={26} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {t('buses.busDetails')}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            {t('tracking.demoNotice')}
          </p>
        </div>
      </div>

      {isLoading && (
        <LoadingSpinner message={t('common.loading')} />
      )}

      {error && !isLoading && (
        <div
          role="alert"
          className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {!isLoading && bus && (
        <>
          <BusDetailsCard
            bus={bus}
            onTrackBus={(selectedBus) =>
              navigate(`/tracking/${selectedBus.id}`)
            }
          />

          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-gray-900">
              Simulated Bus ETA
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {t('tracking.demoNotice')}
            </p>

            {etaError && (
              <p
                role="status"
                className="mt-4 rounded-lg bg-orange-50 p-3 text-sm text-orange-700"
              >
                {etaError}
              </p>
            )}

            {eta && (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-blue-50 p-4">
                  <p className="text-xs text-gray-600">
                    {t('buses.arrivalTime')}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-xl font-bold text-blue-800">
                    <Clock3 size={20} />
                    {eta.estimatedArrivalText}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-600">
                    {t('buses.currentStop')}
                  </p>
                  <p className="mt-2 flex items-center gap-2 font-semibold text-gray-900">
                    <MapPin size={18} className="text-blue-600" />
                    {eta.currentStop?.name ?? '—'}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-600">
                    {t('buses.nextStop')}
                  </p>
                  <p className="mt-2 flex items-center gap-2 font-semibold text-gray-900">
                    <Navigation size={18} className="text-green-600" />
                    {eta.nextStop?.name ?? '—'}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-600">
                    Distance to next stop
                  </p>
                  <p className="mt-2 font-semibold text-gray-900">
                    {eta.distanceToNextStopKm !== null
                      ? `${eta.distanceToNextStopKm} km`
                      : 'Unavailable'}
                  </p>
                </div>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}

export default BusDetails
