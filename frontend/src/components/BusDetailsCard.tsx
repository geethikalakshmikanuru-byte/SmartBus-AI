
import {
  BusFront,
  MapPin,
  Clock3,
  Route,
  Navigation,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import type { Bus } from '../types/bus'

interface BusDetailsCardProps {
  bus: Bus
  onTrackBus?: (bus: Bus) => void
}

function BusDetailsCard({
  bus,
  onTrackBus,
}: BusDetailsCardProps) {
  const { t } = useTranslation()

  const statusLabels = {
    'on-time': t('buses.onTime'),
    delayed: t('buses.delayed'),
    arriving: t('buses.arriving'),
    'not-operating': t('buses.notOperating'),
  }

  const statusColors = {
    'on-time': 'bg-green-50 text-green-700',
    delayed: 'bg-orange-50 text-orange-700',
    arriving: 'bg-blue-50 text-blue-700',
    'not-operating': 'bg-gray-100 text-gray-600',
  }

  return (
    <section className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <BusFront size={30} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {bus.busNumber}
            </h2>
            <p className="text-sm text-gray-500">
              {bus.routeName}
            </p>
          </div>
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusColors[bus.status]}`}
        >
          {statusLabels[bus.status]}
        </span>
      </div>

      <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-gray-50 p-4">
          <p className="text-xs text-gray-500">
            {t('buses.destination')}
          </p>
          <p className="mt-1 font-semibold text-gray-900">
            {bus.destination}
          </p>
        </div>

        <div className="rounded-xl bg-gray-50 p-4">
          <p className="text-xs text-gray-500">
            {t('buses.arrivalTime')}
          </p>
          <p className="mt-1 flex items-center gap-2 font-semibold text-gray-900">
            <Clock3 size={17} className="text-blue-600" />
            {bus.estimatedArrivalMinutes} {t('buses.minutes')}
          </p>
        </div>

        <div className="rounded-xl bg-gray-50 p-4">
          <p className="text-xs text-gray-500">
            {t('buses.currentStop')}
          </p>
          <p className="mt-1 flex items-center gap-2 font-semibold text-gray-900">
            <MapPin size={17} className="text-blue-600" />
            {bus.currentStop}
          </p>
        </div>

        <div className="rounded-xl bg-gray-50 p-4">
          <p className="text-xs text-gray-500">
            {t('buses.nextStop')}
          </p>
          <p className="mt-1 flex items-center gap-2 font-semibold text-gray-900">
            <Navigation size={17} className="text-green-600" />
            {bus.nextStop}
          </p>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-5">
        <h3 className="mb-4 flex items-center gap-2 font-bold text-gray-900">
          <Route size={19} className="text-blue-700" />
          {t('tracking.routeDetails')}
        </h3>

        <ol className="space-y-3">
          {bus.stops.map((stop, index) => (
            <li
              key={`${stop.stopId}-${index}`}
              className="flex items-start gap-3"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                {index + 1}
              </span>

              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">
                  {stop.stopName}
                </p>
                <p className="text-xs text-gray-500">
                  {stop.arrivalTime}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-5 rounded-lg bg-blue-50 p-3 text-xs text-blue-800">
        {t('tracking.demoNotice')}
      </p>

      <button
        type="button"
        onClick={() => onTrackBus?.(bus)}
        disabled={!onTrackBus || !bus.isActive}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Navigation size={18} />
        {t('buses.trackBus')}
      </button>
    </section>
  )
}

export default BusDetailsCard
