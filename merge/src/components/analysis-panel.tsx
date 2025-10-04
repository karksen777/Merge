'use client';

import { useState, useTransition, useEffect } from 'react';
import type { RegionalAuraDataWithStatus } from '@/types/aura';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { TrendChart } from './trend-chart';
import { explainAnomaly } from '@/ai/flows/explain-anomaly';
import { Loader2, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type AnalysisPanelProps = {
  region: RegionalAuraDataWithStatus | null;
  onClose: () => void;
};

const statusBadgeVariant = {
  high: 'destructive',
  low: 'default',
  normal: 'secondary',
} as const;

export default function AnalysisPanel({ region, onClose }: AnalysisPanelProps) {
  const [aiExplanation, setAiExplanation] = useState<string>('');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    // Reset AI explanation when region changes
    setAiExplanation('');
  }, [region]);

  const handleExplain = () => {
    if (!region) return;
    setAiExplanation('');
    startTransition(async () => {
      try {
        const result = await explainAnomaly({
          region: region.region,
          currentIntensity: region.currentIntensity,
          trendData: region.trendData,
        });
        setAiExplanation(result.explanation);
      } catch (error) {
        console.error('Error fetching AI explanation:', error);
        setAiExplanation('Failed to generate AI explanation. Please try again.');
      }
    });
  };

  const isOpen = region !== null;

  return (
    <Sheet open={isOpen} onOpenChange={open => !open && onClose()}>
      <SheetContent className="w-full max-w-md sm:max-w-lg bg-background/80 p-0 backdrop-blur-sm">
        {region && (
          <ScrollArea className="h-full">
            <div className="space-y-6 p-6">
              <SheetHeader className="text-left">
                <div className="flex items-center justify-between">
                  <SheetTitle className="font-headline text-2xl">
                    {region.region}
                  </SheetTitle>
                  <Badge
                    variant={statusBadgeVariant[region.anomalyStatus]}
                    className="text-xs"
                  >
                    {region.anomalyStatus.toUpperCase()}
                  </Badge>
                </div>
                <SheetDescription>Detailed Anomaly Analysis</SheetDescription>
              </SheetHeader>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Core Analysis</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Current Intensity</p>
                    <p className="text-2xl font-bold text-primary">
                      {(region.currentIntensity * 100).toFixed(0)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">AI-Calculated Avg.</p>
                    <p className="text-2xl font-bold">
                      {(region.aiBaseline.calculatedAverage * 100).toFixed(0)}%
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Confidence: {(region.aiBaseline.confidence * 100).toFixed(0)}%
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">AI Root Cause Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {region.aiCausalAnalysis}
                  </p>
                  <Button
                    onClick={handleExplain}
                    disabled={isPending}
                    className="w-full"
                  >
                    {isPending ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Zap className="mr-2 h-4 w-4" />
                    )}
                    Generate New AI Explanation
                  </Button>
                  {isPending && (
                    <div className="mt-4 rounded-md bg-secondary/50 p-4 text-sm text-muted-foreground">
                      Generating live analysis...
                    </div>
                  )}
                  {aiExplanation && !isPending && (
                    <div className="mt-4 rounded-r-md border-l-2 border-primary bg-secondary/50 p-4 text-sm">
                      <p className="mb-1 font-semibold text-primary-foreground">
                        Live AI Analysis:
                      </p>
                      {aiExplanation}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Trend Visualization</CardTitle>
                </CardHeader>
                <CardContent>
                  <TrendChart trendData={region.trendData} />
                </CardContent>
              </Card>
            </div>
          </ScrollArea>
        )}
      </SheetContent>
    </Sheet>
  );
}
