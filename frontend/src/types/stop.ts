
export interface BusStop {
  id: string
  stopName: string
  alternateNames: string[]
  area?: string
  city: 'Vijayawada'
  latitude?: number
  longitude?: number
  isActive: boolean
}

export interface StopSearchResult {
  stops: BusStop[]
  total: number
  query: string
}

export interface UpcomingBus {
  busId: string
  busNumber: string
  routeName: string
  destination: string
  estimatedArrivalMinutes: number
  scheduledTime?: string
  status: 'on-time' | 'delayed' | 'arriving'
}
