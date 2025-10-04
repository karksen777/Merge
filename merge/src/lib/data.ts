import type { RegionalAuraData } from '@/types/aura';

export const regionalAuraData: RegionalAuraData[] = [
  {
    region: 'South Florida',
    lat: 26.1,
    lng: -80.8,
    currentIntensity: 0.85,
    aiBaseline: {
      calculatedAverage: 0.7,
      confidence: 0.95,
    },
    aiCausalAnalysis:
      'High anomaly corresponds with a 25% increase in precipitation over the last 30 days, likely accelerating nutrient runoff.',
    trendData: {
      labels: ['-30d', '-20d', '-10d', 'Current'],
      datasets: [
        {
          label: 'Precipitation Anomaly (%)',
          data: [5, 10, 25, 26],
          borderColor: 'hsl(var(--chart-1))',
          tension: 0.1,
        },
      ],
    },
  },
  {
    region: 'Florida Panhandle',
    lat: 30.4,
    lng: -84.2,
    currentIntensity: 0.9,
    aiBaseline: {
      calculatedAverage: 0.6,
      confidence: 0.98,
    },
    aiCausalAnalysis:
      'Severe anomaly linked to a sustained +4°C temperature deviation, creating optimal conditions for rapid algal blooms.',
    trendData: {
      labels: ['-30d', '-20d', '-10d', 'Current'],
      datasets: [
        {
          label: 'Temperature Anomaly (°C)',
          data: [1.5, 2.0, 4.0, 4.2],
          borderColor: 'hsl(var(--chart-2))',
          tension: 0.1,
        },
      ],
    },
  },
  {
    region: 'Central Florida',
    lat: 28.5,
    lng: -81.3,
    currentIntensity: 0.65,
    aiBaseline: {
      calculatedAverage: 0.62,
      confidence: 0.92,
    },
    aiCausalAnalysis:
      'Intensity is within normal parameters. Minor fluctuations are consistent with seasonal temperature changes.',
    trendData: {
      labels: ['-30d', '-20d', '-10d', 'Current'],
      datasets: [
        {
          label: 'Phosphate Levels (µg/L)',
          data: [50, 52, 55, 53],
          borderColor: 'hsl(var(--chart-4))',
          tension: 0.1,
        },
      ],
    },
  },
];
