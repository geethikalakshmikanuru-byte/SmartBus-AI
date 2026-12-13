
export type BusStatus = 'on-time' | 'delayed' | 'arriving' | 'not-operating'

export interface BusLocation {
  latitude: number
  longitude: number
  updatedAt?: string
}

export interface BusStopTime {
  stopId: string
  stopName: string
  arrivalTime: string
  departureTime?: string
}

export interface Bus {
  id: string
  busNumber: string
  routeId: string
  routeName: string
  startingPoint: string
  destination: string
  currentStop: string
  nextStop: string
  estimatedArrivalMinutes: number
  status: BusStatus
  simulatedLocation: BusLocation
  stops: BusStopTime[]
  isActive: boolean
}

export interface BusSearchResult {
  buses: Bus[]
  total: number
  query: string
}
