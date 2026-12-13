
import { useTranslation } from 'react-i18next'
import { Wrench } from 'lucide-react'

import MechanicCard from '../components/MechanicCard'

const demoMechanics = [
  {
    id: 'mechanic-1',
    name: 'Demo Mechanic Station 1',
    area: 'Benz Circle',
    address: 'Demo location, Benz Circle, Vijayawada',
    phone: 'Not available',
  },
  {
    id: 'mechanic-2',
    name: 'Demo Mechanic Station 2',
    area: 'Governor Peta',
    address: 'Demo location, Governor Peta, Vijayawada',
    phone: 'Not available',
  },
  {
    id: 'mechanic-3',
    name: 'Demo Mechanic Station 3',
    area: 'Auto Nagar',
    address: 'Demo location, Auto Nagar, Vijayawada',
    phone: 'Not available',
  },
]

function NearbyMechanics() {
  const { t } = useTranslation()

  return (
    <section className="mx-auto w-full max-w-6xl">
      <div className="mb-6">
        <div className="mb-3 flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <Wrench size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
              {t('nearby.mechanicsTitle')}
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              {t('nearby.mechanicsDescription')}
            </p>
          </div>
        </div>

        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {t('nearby.demoNotice')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
     {demoMechanics.map((mechanic) => (
        <MechanicCard
            key={mechanic.id}
            name={mechanic.name}
            area={mechanic.area}
            phoneNumber={mechanic.phone}
        />
        ))}
      </div>
    </section>
  )
}

export default NearbyMechanics
