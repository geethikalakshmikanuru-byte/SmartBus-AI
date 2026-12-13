
import { apiRequest } from './api'

export interface ETAStop {
  _id: string
  name: string
  city: string
  latitude?: number
  longitude?: number
}

export interface BusETA {
  busNumber: string
  routeNumber: string
  currentStop: ETAStop | null
  nextStop: ETAStop | null
  distanceToNextStopKm: number | null
  estimatedArrivalMinutes: number | null
  estimatedArrivalText: string
  simulatedSpeedKmh: number
  isSimulated: boolean
  calculatedAt: string
}

interface ETAApiResponse {
  success: boolean
  message: string
  data: BusETA
}

export const etaService = {
  async getBusETA(busId: string): Promise<BusETA> {
    const response = await apiRequest<ETAApiResponse>(
      `/eta/${encodeURIComponent(busId)}`,
    )

    if (!response.success || !response.data) {
      throw new Error(
        response.message || 'Unable to retrieve bus ETA.',
      )
    }

    return response.data
  },
}
