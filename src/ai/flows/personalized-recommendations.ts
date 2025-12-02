'use server';

/**
 * @fileOverview Provides personalized song recommendations based on user listening history.
 *
 * - generateRecommendations - A function that generates song recommendations for a user.
 * - RecommendationsInput - The input type for the generateRecommendations function.
 * - RecommendationsOutput - The return type for the generateRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendationsInputSchema = z.object({
  listeningHistory: z
    .string()
    .describe(
      'A comma-separated list of song names representing the user listening history.'
    ),
  numberOfRecommendations: z
    .number()
    .default(5)
    .describe('The number of song recommendations to generate.'),
});
export type RecommendationsInput = z.infer<typeof RecommendationsInputSchema>;

const RecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('An array of song recommendations.'),
});
export type RecommendationsOutput = z.infer<typeof RecommendationsOutputSchema>;

export async function generateRecommendations(
  input: RecommendationsInput
): Promise<RecommendationsOutput> {
  return generateRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendationsPrompt',
  input: {schema: RecommendationsInputSchema},
  output: {schema: RecommendationsOutputSchema},
  prompt: `You are a music recommendation expert. Based on the user's listening history, provide personalized song recommendations.

User Listening History: {{{listeningHistory}}}
Number of Recommendations: {{{numberOfRecommendations}}}

Recommendations:`,
});

const generateRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateRecommendationsFlow',
    inputSchema: RecommendationsInputSchema,
    outputSchema: RecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
