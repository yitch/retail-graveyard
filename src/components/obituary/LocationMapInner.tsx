'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { BusinessLocation } from '@/lib/types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default icon issue in Next.js
const closedIcon = new L.DivIcon({
  className: 'custom-marker',
  html: '<div style="width:12px;height:12px;background:#DC2626;border:2px solid #fff;border-radius:50%;box-shadow:0 1px 3px rgba(0,0,0,0.4)"></div>',
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

interface LocationMapInnerProps {
  locations: BusinessLocation[];
  businessName: string;
}

export default function LocationMapInner({ locations, businessName }: LocationMapInnerProps) {
  // Calculate center from all locations
  const avgLat = locations.reduce((sum, l) => sum + l.lat, 0) / locations.length;
  const avgLng = locations.reduce((sum, l) => sum + l.lng, 0) / locations.length;

  return (
    <div className="h-64 rounded-lg overflow-hidden border border-[#3a3530]">
      <MapContainer
        center={[avgLat, avgLng]}
        zoom={12}
        className="h-full w-full"
        style={{ background: '#1e1b18' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {locations.map((loc, i) => (
          <Marker key={i} position={[loc.lat, loc.lng]} icon={closedIcon}>
            <Popup>
              <div className="text-xs">
                <p className="font-bold">{loc.name}</p>
                {loc.address && <p className="text-gray-500">{loc.address}</p>}
                <p className="text-gray-400">
                  {loc.opened && `${loc.opened}`}
                  {loc.opened && loc.closed && ' \u2013 '}
                  {loc.closed && `${loc.closed}`}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
