'use client';

import type { TrendData } from '@/types/aura';
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartTooltipContent,
  ChartContainer,
  ChartTooltip,
  type ChartConfig,
} from '@/components/ui/chart';

type TrendChartProps = {
  trendData: TrendData;
};

export function TrendChart({ trendData }: TrendChartProps) {
  const dataset = trendData.datasets[0];
  const chartData = trendData.labels.map((label, index) => ({
    name: label,
    value: dataset.data[index],
  }));

  const chartConfig = {
    value: {
      label: dataset.label,
      color: dataset.borderColor,
    },
  } satisfies ChartConfig;

  return (
    <div className="h-64 w-full">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 20,
            left: -10,
            bottom: 5,
          }}
        >
          <CartesianGrid
            vertical={false}
            strokeDasharray="3 3"
            stroke="hsl(var(--border) / 0.5)"
          />
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            domain={['auto', 'auto']}
          />
          <ChartTooltip cursor={true} content={<ChartTooltipContent indicator="dot" />} />
          <Line
            dataKey="value"
            type="monotone"
            stroke="var(--color-value)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ChartContainer>
    </div>
  );
}
