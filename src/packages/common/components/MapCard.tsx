'use client';

import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

/** The municipality's position (from the site settings) on an OpenStreetMap map. */
export default function MapCard({ center }: { center: [number, number] }) {
  return (
    // Leaflet reads `center` only when it mounts: a new key re-centres it after a change.
    <MapContainer
      key={center.join(',')}
      dragging={false}
      center={center}
      zoom={13}
      style={{ height: '400px', width: '100%' }}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
    </MapContainer>
  );
}
