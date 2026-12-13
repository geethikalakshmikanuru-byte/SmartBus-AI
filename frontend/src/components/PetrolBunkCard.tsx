
import { Fuel, MapPin, Navigation } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface PetrolBunkCardProps {
  name: string
  area: string
  distance?: string
  onViewLocation?: () => void
}

function PetrolBunkCard({
  name,
  area,
  distance,
  onViewLocation,
}: PetrolBunkCardProps) {
  const { t } = useTranslation()

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-blue-200 hover:shadow-md">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
          <Fuel size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-gray-900">{name}</h3>

          <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
            <MapPin size={14} />
            {area}
          </p>

          {distance && (
            <p className="mt-1 text-xs text-gray-500">
              {distance}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
          {t('common.demo')}
        </span>

        <button
          type="button"
          onClick={onViewLocation}
          disabled={!onViewLocation}
          className="flex items-center gap-2 rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Navigation size={15} />
          {t('common.viewLocation')}
        </button>
      </div>
    </article>
  )
}

export default PetrolBunkCard
