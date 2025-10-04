'use server';
/**
 * @fileOverview Explains the likely causes of an anomaly in a given region.
 *
 * - explainAnomaly - A function that takes a region name and returns an AI-generated explanation of the likely causes of the anomaly.
 * - ExplainAnomalyInput - The input type for the explainAnomaly function.
 * - ExplainAnomalyOutput - The return type for the explainAnomaly function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainAnomalyInputSchema = z.object({
  region: z.string().describe('The name of the region to explain the anomaly for.'),
  currentIntensity: z.number().describe('The current intensity of the anomaly.'),
  trendData: z.object({
    labels: z.array(z.string()),
    datasets: z.array(z.object({
      label: z.string(),
      data: z.array(z.number()),
      borderColor: z.string(),
      tension: z.number()
    }))
  }).describe('The trend data for the region.'),
});
export type ExplainAnomalyInput = z.infer<typeof ExplainAnomalyInputSchema>;

const ExplainAnomalyOutputSchema = z.object({
  explanation: z.string().describe('An AI-generated explanation of the likely causes of the anomaly.'),
});
export type ExplainAnomalyOutput = z.infer<typeof ExplainAnomalyOutputSchema>;

export async function explainAnomaly(input: ExplainAnomalyInput): Promise<ExplainAnomalyOutput> {
  return explainAnomalyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainAnomalyPrompt',
  input: {schema: ExplainAnomalyInputSchema},
  output: {schema: ExplainAnomalyOutputSchema},
  prompt: `You are an expert in ecological analysis. Given the region, current intensity, and trend data, explain the likely causes of the anomaly.\n\nRegion: {{{region}}}\nCurrent Intensity: {{{currentIntensity}}}\nTrend Data:\n{{#each trendData.datasets}}\n  Label: {{{this.label}}}\n  Data: {{this.data}}\n{{/each}}\n\nExplanation:`, // Added trend data to the prompt
});

const explainAnomalyFlow = ai.defineFlow(
  {
    name: 'explainAnomalyFlow',
    inputSchema: ExplainAnomalyInputSchema,
    outputSchema: ExplainAnomalyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
