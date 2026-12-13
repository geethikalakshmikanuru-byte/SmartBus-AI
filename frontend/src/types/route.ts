
export interface RouteStop {
  stopId: string
  stopName: string
  sequence: number
  distanceFromStartKm?: number
}

export interface BusRoute {
  id: string
  routeNumber: string
  routeName: string
  startingPoint: string
  destination: string
  stops: RouteStop[]
  totalDistanceKm?: number
  estimatedDurationMinutes?: number
  isActive: boolean
}

export interface RouteSearchResult {
  routes: BusRoute[]
  total: number
  query: string
}
