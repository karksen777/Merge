import { AuraPage } from '@/components/aura-page';
import { regionalAuraData } from '@/lib/data';
import type { RegionalAuraDataWithStatus } from '@/types/aura';

export default function Home() {
  const dataWithStatus: RegionalAuraDataWithStatus[] = regionalAuraData.map(region => {
    const difference = region.currentIntensity - region.aiBaseline.calculatedAverage;
    let anomalyStatus: 'high' | 'low' | 'normal';

    if (difference > 0.1) {
      anomalyStatus = 'high';
    } else if (difference < -0.1) {
      anomalyStatus = 'low';
    } else {
      anomalyStatus = 'normal';
    }

    return {
      ...region,
      anomalyStatus,
    };
  });

  return (
    <main className="h-dvh w-dvw overflow-hidden bg-background">
      <AuraPage data={dataWithStatus} />
    </main>
  );
}
