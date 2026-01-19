'use server';

/**
 * @fileOverview An AI-powered tool to analyze real-time and historical property data.
 *
 * - analyzePropertyPerformance - A function that handles the property performance analysis process.
 * - AnalyzePropertyPerformanceInput - The input type for the analyzePropertyPerformance function.
 * - AnalyzePropertyPerformanceOutput - The return type for the analyzePropertyPerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePropertyPerformanceInputSchema = z.object({
  propertyAddress: z.string().describe('The address of the property to analyze.'),
  financialData: z.string().describe('Real-time and historical financial data of the property, including income, expenses, and cash flow.'),
  marketTrends: z.string().describe('Current market trends and conditions in the property location.'),
});
export type AnalyzePropertyPerformanceInput = z.infer<typeof AnalyzePropertyPerformanceInputSchema>;

const AnalyzePropertyPerformanceOutputSchema = z.object({
  summary: z.string().describe('A summary of the property performance analysis.'),
  trends: z.string().describe('Identified trends in the property data.'),
  risks: z.string().describe('Potential risks associated with the property.'),
  opportunities: z.string().describe('Opportunities to maximize returns on the property.'),
  recommendations: z.string().describe('Recommendations for the real estate investor based on the analysis.'),
});
export type AnalyzePropertyPerformanceOutput = z.infer<typeof AnalyzePropertyPerformanceOutputSchema>;

export async function analyzePropertyPerformance(input: AnalyzePropertyPerformanceInput): Promise<AnalyzePropertyPerformanceOutput> {
  return analyzePropertyPerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzePropertyPerformancePrompt',
  input: {schema: AnalyzePropertyPerformanceInputSchema},
  output: {schema: AnalyzePropertyPerformanceOutputSchema},
  prompt: `You are an expert real estate analyst.

You will analyze the real-time and historical data of a property, identify trends, risks, and opportunities to maximize returns, and provide recommendations for the real estate investor.

Property Address: {{{propertyAddress}}}
Financial Data: {{{financialData}}}
Market Trends: {{{marketTrends}}}

Summary: 
Trends:
Risks:
Opportunities:
Recommendations:`,
});

const analyzePropertyPerformanceFlow = ai.defineFlow(
  {
    name: 'analyzePropertyPerformanceFlow',
    inputSchema: AnalyzePropertyPerformanceInputSchema,
    outputSchema: AnalyzePropertyPerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
