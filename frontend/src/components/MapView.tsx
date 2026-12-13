
import { useEffect } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import type { BusLocation } from '../types/bus'

interface MapViewProps {
  busLocation?: BusLocation
  routeCoordinates?: [number, number][]
  busNumber?: string
  height?: string
}

const VIJAYAWADA_CENTER: [number, number] = [16.5062, 80.6480]

const busIcon = L.divIcon({
  className: 'smartbus-map-marker',
  html: `
    <div style="
      width: 38px;
      height: 38px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #1d4ed8;
      color: white;
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.25);
      font-size: 18px;
    ">🚌</div>
  `,
  iconSize: [38, 38],
  iconAnchor: [19, 19],
})

interface MapUpdaterProps {
  position: [number, number]
}

function MapUpdater({ position }: MapUpdaterProps) {
  const map = useMap()

  useEffect(() => {
    map.setView(position, map.getZoom())
  }, [map, position])

  return null
}

function MapView({
  busLocation,
  routeCoordinates = [],
  busNumber = 'Demo Bus',
  height = '400px',
}: MapViewProps) {
  const position: [number, number] = busLocation
    ? [busLocation.latitude, busLocation.longitude]
    : VIJAYAWADA_CENTER

  return (
    <div
      className="w-full overflow-hidden rounded-2xl border border-gray-200"
      style={{ height }}
    >
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater position={position} />

        {routeCoordinates.length > 1 && (
          <Polyline
            positions={routeCoordinates}
            pathOptions={{
              color: '#2563eb',
              weight: 5,
              opacity: 0.8,
            }}
          />
        )}

        {busLocation && (
          <Marker position={position} icon={busIcon}>
            <Popup>
              <strong>{busNumber}</strong>
              <br />
              Simulated bus location
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  )
}

export default MapView
