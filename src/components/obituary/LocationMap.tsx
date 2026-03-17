'use client';

import { BusinessLocation } from '@/lib/types';
import { useEffect, useState } from 'react';

interface LocationMapProps {
  locations: BusinessLocation[];
  businessName: string;
}

export default function LocationMap({ locations, businessName }: LocationMapProps) {
  const [MapComponent, setMapComponent] = useState<React.ComponentType<{ locations: BusinessLocation[]; businessName: string }> | null>(null);

  useEffect(() => {
    import('./LocationMapInner').then((mod) => {
      setMapComponent(() => mod.default);
    });
  }, []);

  if (!locations || locations.length === 0) return null;

  if (!MapComponent) {
    return (
      <div className="h-64 bg-[#1e1b18] border border-[#3a3530] rounded-lg flex items-center justify-center text-[#6B6056] text-sm">
        Loading map...
      </div>
    );
  }

  return <MapComponent locations={locations} businessName={businessName} />;
}
