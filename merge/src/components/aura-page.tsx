'use client';

import { useState } from 'react';
import type { RegionalAuraDataWithStatus } from '@/types/aura';
import { APIProvider } from '@vis.gl/react-google-maps';
import { GOOGLE_MAPS_API_KEY } from '@/lib/config';
import AuraMap from '@/components/aura-map';
import AnalysisPanel from '@/components/analysis-panel';

type AuraPageProps = {
  data: RegionalAuraDataWithStatus[];
};

export function AuraPage({ data }: AuraPageProps) {
  const [selectedRegion, setSelectedRegion] =
    useState<RegionalAuraDataWithStatus | null>(null);

  const handleSelectRegion = (region: RegionalAuraDataWithStatus | null) => {
    setSelectedRegion(region);
  };

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
      <div className="relative h-full w-full">
        <AuraMap
          regions={data}
          selectedRegion={selectedRegion}
          onSelectRegion={handleSelectRegion}
        />
        <AnalysisPanel
          region={selectedRegion}
          onClose={() => handleSelectRegion(null)}
        />
        <header className="pointer-events-none absolute left-0 top-0 w-full p-4 md:p-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-headline text-3xl font-bold tracking-tight text-white drop-shadow-lg sm:text-4xl">
              AURA
            </h1>
            <p className="mt-1 text-lg text-gray-200 drop-shadow-md">
              AI-Powered Geospatial Analysis
            </p>
          </div>
        </header>
      </div>
    </APIProvider>
  );
}
