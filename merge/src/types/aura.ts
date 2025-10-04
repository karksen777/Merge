export interface TrendData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
    tension: number;
  }[];
}

export interface RegionalAuraData {
  region: string;
  lat: number;
  lng: number;
  currentIntensity: number;
  aiBaseline: {
    calculatedAverage: number;
    confidence: number;
  };
  aiCausalAnalysis: string;
  trendData: TrendData;
}

export interface RegionalAuraDataWithStatus extends RegionalAuraData {
  anomalyStatus: 'high' | 'low' | 'normal';
}
