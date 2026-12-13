
import { apiRequest } from './api'
import type { Bus, BusSearchResult } from '../types/bus'

export const busService = {
  async getAllBuses(): Promise<Bus[]> {
    return apiRequest<Bus[]>('/buses')
  },

  async getBusById(busId: string): Promise<Bus> {
    return apiRequest<Bus>(`/buses/${encodeURIComponent(busId)}`)
  },

  async searchBuses(query: string): Promise<BusSearchResult> {
    return apiRequest<BusSearchResult>(
      `/buses/search?q=${encodeURIComponent(query)}`,
    )
  },

  async getBusesByStop(stopId: string): Promise<Bus[]> {
    return apiRequest<Bus[]>(
      `/buses/by-stop/${encodeURIComponent(stopId)}`,
    )
  },
}
