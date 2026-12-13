
import { apiRequest } from './api'
import type { Bus, BusLocation } from '../types/bus'

interface BackendStop {
  _id: string
  name: string
}

interface BackendRoute {
  _id: string
  routeNumber: string
  routeName: string
  startPoint: string
  endPoint: string
  stops?: BackendStop[]
}

interface BackendTrackingResponse {
  success: boolean
  message: string
  data: {
    busNumber: string
    route: BackendRoute
    location: {
      latitude: number
      longitude: number
      speed: number
      currentStop: BackendStop | null
      nextStop: BackendStop | null
      estimatedArrivalMinutes: number
      isSimulated: boolean
      recordedAt: string
    }
  }
}

export interface BusTrackingInfo {
  busId: string
  busNumber: string
  currentStop: string
  nextStop: string
  estimatedArrivalMinutes: number
  status: string
  simulatedLocation: BusLocation
  lastUpdated: string
}

export interface BusTrackingDetails {
  tracking: BusTrackingInfo
  route: Bus
}

export const trackingService = {
  async getBusTrackingDetails(
    busId: string,
  ): Promise<BusTrackingDetails> {
    const response = await apiRequest<BackendTrackingResponse>(
      `/tracking/${encodeURIComponent(busId)}`,
    )

    if (!response.success || !response.data) {
      throw new Error(
        response.message || 'Unable to retrieve bus tracking information.',
      )
    }

    const { location } = response.data
    const backendRoute = response.data.route

    const simulatedLocation: BusLocation = {
      latitude: location.latitude,
      longitude: location.longitude,
      updatedAt: location.recordedAt,
    }

    const tracking: BusTrackingInfo = {
      busId,
      busNumber: response.data.busNumber,
      currentStop: location.currentStop?.name || 'Not available',
      nextStop: location.nextStop?.name || 'Not available',
      estimatedArrivalMinutes: location.estimatedArrivalMinutes,
      status: 'on-time',
      simulatedLocation,
      lastUpdated: location.recordedAt,
    }

    const route: Bus = {
      id: backendRoute._id,
      busNumber: response.data.busNumber,
      routeId: backendRoute._id,
      routeName: backendRoute.routeName,
      startingPoint: backendRoute.startPoint,
      destination: backendRoute.endPoint,
      currentStop: tracking.currentStop,
      nextStop: tracking.nextStop,
      estimatedArrivalMinutes: tracking.estimatedArrivalMinutes,
      status: 'on-time',
      simulatedLocation,
      stops: (backendRoute.stops || []).map((stop) => ({
        stopId: stop._id,
        stopName: stop.name,
        arrivalTime: '',
      })),
      isActive: true,
    }

    return { tracking, route }
  },
}
