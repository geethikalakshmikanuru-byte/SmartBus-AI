
import { ShieldAlert, Phone, ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

function EmergencyCard() {
  const { t } = useTranslation()

  return (
    <section className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <ShieldAlert size={25} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold text-gray-900">
            {t('home.emergencyContacts')}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {t('home.safety')}
          </p>

          <a
            href="tel:112"
            className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-red-600 px-4 py-3 text-white transition hover:bg-red-700"
          >
            <span className="flex items-center gap-2 font-bold">
              <Phone size={19} />
              112
            </span>

            <span className="flex items-center gap-1 text-sm font-medium">
              {t('home.safety')}
              <ArrowUpRight size={16} />
            </span>
          </a>

          <p className="mt-3 text-xs leading-5 text-gray-500">
            Use 112 for emergency assistance. This is a real emergency
            contact, not a demo service.
          </p>
        </div>
      </div>
    </section>
  )
}

export default EmergencyCard
