
import { apiRequest } from './api'
import type {
  BusStop,
  StopSearchResult,
  UpcomingBus,
} from '../types/stop'

interface StopApiResponse {
  success: boolean
  message: string
  count?: number
  data: BackendStop[]
}

interface BackendStop {
  _id: string
  name: string
  nameTe?: string
  nameHi?: string
  aliases?: string[]
  city: 'Vijayawada'
  latitude?: number
  longitude?: number
  isActive: boolean
}

interface SingleStopApiResponse {
  success: boolean
  message: string
  data: BackendStop
}

function mapStop(stop: BackendStop): BusStop {
  return {
    id: stop._id,
    stopName: stop.name,
    alternateNames: [
      ...(stop.aliases || []),
      ...(stop.nameTe ? [stop.nameTe] : []),
      ...(stop.nameHi ? [stop.nameHi] : []),
    ],
    city: stop.city,
    latitude: stop.latitude,
    longitude: stop.longitude,
    isActive: stop.isActive,
  }
}

export const stopService = {
  async getAllStops(): Promise<BusStop[]> {
    const response = await apiRequest<StopApiResponse>('/stops')

    if (!response.success || !Array.isArray(response.data)) {
      throw new Error(response.message || 'Unable to retrieve bus stops.')
    }

    return response.data.map(mapStop)
  },

  async getStopById(stopId: string): Promise<BusStop> {
    const response = await apiRequest<SingleStopApiResponse>(
      `/stops/${encodeURIComponent(stopId)}`,
    )

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Bus stop not found.')
    }

    return mapStop(response.data)
  },

  async searchStops(query: string): Promise<StopSearchResult> {
    const response = await apiRequest<StopApiResponse>(
      `/stops/search?q=${encodeURIComponent(query)}`,
    )

    if (!response.success || !Array.isArray(response.data)) {
      throw new Error(response.message || 'Unable to search bus stops.')
    }

    const stops = response.data.map(mapStop)

    return {
      stops,
      total: stops.length,
      query,
    }
  },


  async getUpcomingBuses(stopId: string): Promise<UpcomingBus[]> {
    const response = await apiRequest<{
      success: boolean
      message: string
      count: number
      data: UpcomingBus[]
    }>(
      `/stops/${encodeURIComponent(stopId)}/upcoming-buses`,
    )

    if (!response.success || !Array.isArray(response.data)) {
      throw new Error(
        response.message || 'Unable to retrieve upcoming buses.',
      )
    }

    return response.data
  },
}
