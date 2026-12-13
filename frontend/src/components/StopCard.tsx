
import { MapPin, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import type { BusStop } from '../types/stop'

interface StopCardProps {
  stop: BusStop
  onSelect: (stop: BusStop) => void
}

function StopCard({ stop, onSelect }: StopCardProps) {
  const { t } = useTranslation()

  return (
    <button
      type="button"
      onClick={() => onSelect(stop)}
      disabled={!stop.isActive}
      className="flex w-full items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-300 hover:bg-blue-50/30 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
          <MapPin size={22} />
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-gray-900">
            {stop.stopName}
          </h3>

          {stop.area && (
            <p className="mt-1 truncate text-xs text-gray-500">
              {stop.area}, Vijayawada
            </p>
          )}

          <p className="mt-1 text-xs text-gray-400">
            {t('stops.upcomingBuses')}
          </p>
        </div>
      </div>

      <ArrowRight
        size={20}
        className="shrink-0 text-blue-600"
      />
    </button>
  )
}

export default StopCard
