'use server';

/**
 * @fileOverview Provides AI-powered recommendations for recycling resources or artistic applications for e-waste based on its category and condition.
 *
 * - aiRecommendationTool - A function that provides e-waste recommendations.
 * - AIRecommendationToolInput - The input type for the aiRecommendationTool function.
 * - AIRecommendationToolOutput - The return type for the aiRecommendationTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIRecommendationToolInputSchema = z.object({
  category: z
    .string()
    .describe('The category of the e-waste item (e.g., Laptops, Phones, Parts).'),
  condition: z
    .string()
    .describe('The condition of the e-waste item (e.g., new, used, broken).'),
});
export type AIRecommendationToolInput = z.infer<typeof AIRecommendationToolInputSchema>;

const AIRecommendationToolOutputSchema = z.object({
  recommendation: z
    .string()
    .describe(
      'An AI-powered recommendation for recycling resources or artistic applications for the e-waste item.'
    ),
});
export type AIRecommendationToolOutput = z.infer<typeof AIRecommendationToolOutputSchema>;

export async function aiRecommendationTool(input: AIRecommendationToolInput): Promise<AIRecommendationToolOutput> {
  return aiRecommendationToolFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiRecommendationToolPrompt',
  input: {schema: AIRecommendationToolInputSchema},
  output: {schema: AIRecommendationToolOutputSchema},
  prompt: `You are an AI assistant that provides recommendations for e-waste items based on their category and condition.

  Category: {{{category}}}
  Condition: {{{condition}}}

  Provide a recommendation for recycling resources or artistic applications for this e-waste item.
  `,
});

const aiRecommendationToolFlow = ai.defineFlow(
  {
    name: 'aiRecommendationToolFlow',
    inputSchema: AIRecommendationToolInputSchema,
    outputSchema: AIRecommendationToolOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
