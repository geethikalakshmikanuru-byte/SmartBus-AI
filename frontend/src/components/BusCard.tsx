
import { BusFront, Clock3, MapPin, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import type { Bus } from '../types/bus'

interface BusCardProps {
  bus: Bus
  onViewDetails?: (bus: Bus) => void
  onTrackBus?: (bus: Bus) => void
}

function BusCard({
  bus,
  onViewDetails,
  onTrackBus,
}: BusCardProps) {
  const { t } = useTranslation()

  const statusStyles = {
    'on-time': 'bg-green-50 text-green-700',
    delayed: 'bg-orange-50 text-orange-700',
    arriving: 'bg-blue-50 text-blue-700',
    'not-operating': 'bg-gray-100 text-gray-600',
  }

  const statusLabels = {
    'on-time': t('buses.onTime'),
    delayed: t('buses.delayed'),
    arriving: t('buses.arriving'),
    'not-operating': t('buses.notOperating'),
  }

  return (
    <article className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <BusFront size={25} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900">
              {bus.busNumber}
            </h3>
            <p className="text-sm text-gray-500">
              {bus.routeName}
            </p>
          </div>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[bus.status]}`}
        >
          {statusLabels[bus.status]}
        </span>
      </div>

      <div className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-start gap-2">
          <MapPin size={18} className="mt-0.5 shrink-0 text-blue-600" />
          <div>
            <p className="text-xs text-gray-500">
              {t('buses.currentStop')}
            </p>
            <p className="text-sm font-semibold text-gray-800">
              {bus.currentStop}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <MapPin size={18} className="mt-0.5 shrink-0 text-green-600" />
          <div>
            <p className="text-xs text-gray-500">
              {t('buses.nextStop')}
            </p>
            <p className="text-sm font-semibold text-gray-800">
              {bus.nextStop}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:col-span-2">
          <Clock3 size={18} className="shrink-0 text-blue-600" />
          <p className="text-sm text-gray-600">
            {t('buses.arrivalTime')}:
            <span className="ml-1 font-bold text-gray-900">
              {bus.estimatedArrivalMinutes} {t('buses.minutes')}
            </span>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-4">
        <button
          type="button"
          onClick={() => onViewDetails?.(bus)}
          disabled={!onViewDetails}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-blue-700 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t('buses.viewDetails')}
          <ArrowRight size={16} />
        </button>

        <button
          type="button"
          onClick={() => onTrackBus?.(bus)}
          disabled={!onTrackBus || !bus.isActive}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <MapPin size={16} />
          {t('buses.trackBus')}
        </button>
      </div>
    </article>
  )
}

export default BusCard
