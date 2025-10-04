'use client';

import { Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import type { RegionalAuraDataWithStatus } from '@/types/aura';
import { useCallback, useMemo } from 'react';

type AuraMapProps = {
  regions: RegionalAuraDataWithStatus[];
  selectedRegion: RegionalAuraDataWithStatus | null;
  onSelectRegion: (region: RegionalAuraDataWithStatus) => void;
};

export default function AuraMap({
  regions,
  selectedRegion,
  onSelectRegion,
}: AuraMapProps) {
  const center = useMemo(() => ({ lat: 28.0, lng: -82.0 }), []);

  const getStatusColor = useCallback((status: 'high' | 'low' | 'normal') => {
    switch (status) {
      case 'high':
        return 'hsl(var(--destructive))';
      case 'low':
        return 'hsl(var(--primary))';
      case 'normal':
      default:
        return 'hsl(var(--accent))';
    }
  }, []);

  return (
    <Map
      defaultCenter={center}
      defaultZoom={7}
      gestureHandling={'greedy'}
      disableDefaultUI={true}
      mapId={'1b94d3446fad24c'} // A dark, unlabeled satellite map style
      className="h-full w-full"
    >
      {regions.map(region => (
        <AdvancedMarker
          key={region.region}
          position={{ lat: region.lat, lng: region.lng }}
          onClick={() => onSelectRegion(region)}
        >
          <div className="relative">
            <Pin
              background={getStatusColor(region.anomalyStatus)}
              borderColor={
                selectedRegion?.region === region.region
                  ? 'white'
                  : getStatusColor(region.anomalyStatus)
              }
              glyphColor={'hsl(var(--background))'}
              scale={selectedRegion?.region === region.region ? 1.5 : 1}
            />
            {region.anomalyStatus === 'high' && (
              <span className="absolute left-1/2 top-1/2 -z-10 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75"></span>
                <span className="relative inline-flex h-6 w-6 rounded-full bg-destructive/50"></span>
              </span>
            )}
          </div>
        </AdvancedMarker>
      ))}
    </Map>
  );
}
