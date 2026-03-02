'use server';
/**
 * @fileOverview A Genkit flow for generating personalized environmental recommendations based on a child's sensory profile.
 *
 * - personalizedSensoryRecommendations - A function that generates personalized environmental recommendations.
 * - PersonalizedSensoryRecommendationsInput - The input type for the personalizedSensoryRecommendations function.
 * - PersonalizedSensoryRecommendationsOutput - The return type for the personalizedSensoryRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const PersonalizedSensoryRecommendationsInputSchema = z.object({
  childAge: z.string().optional().describe('The age of the child, e.g., "5 years old".'),
  soundSensitivity: z.string().describe('Description of the child\'s sound sensitivity (e.g., "highly sensitive to loud noises", "enjoys loud music").'),
  lightSensitivity: z.string().describe('Description of the child\'s light sensitivity (e.g., "prefers dim lighting", "attracted to bright lights").'),
  touchSensitivity: z.string().describe('Description of the child\'s touch sensitivity (e.g., "dislikes certain fabric textures", "seeks deep pressure").'),
  movementSensitivity: z.string().describe('Description of the child\'s movement sensitivity (e.g., "constantly fidgets", "avoids swings and slides").'),
  additionalNotes: z.string().optional().describe('Any additional observations or notes about the child\'s sensory behaviors.'),
});
export type PersonalizedSensoryRecommendationsInput = z.infer<typeof PersonalizedSensoryRecommendationsInputSchema>;

// Output Schema
const PersonalizedSensoryRecommendationsOutputSchema = z.object({
  sensoryProfileClassification: z.string().describe('A classification of the child\'s sensory profile (e.g., "Sensory Avoiding - Auditory and Tactile", "Sensory Seeking - Vestibular", "Mixed Sensory Profile").'),
  environmentalRecommendations: z.array(z.string()).describe('A list of personalized environmental recommendations to support the child\'s sensory needs.'),
});
export type PersonalizedSensoryRecommendationsOutput = z.infer<typeof PersonalizedSensoryRecommendationsOutputSchema>;

// Wrapper function
export async function personalizedSensoryRecommendations(
  input: PersonalizedSensoryRecommendationsInput
): Promise<PersonalizedSensoryRecommendationsOutput> {
  return personalizedSensoryRecommendationsFlow(input);
}

// Prompt definition
const prompt = ai.definePrompt({
  name: 'personalizedSensoryRecommendationsPrompt',
  input: {schema: PersonalizedSensoryRecommendationsInputSchema},
  output: {schema: PersonalizedSensoryRecommendationsOutputSchema},
  prompt: `You are an expert in sensory processing and environmental design for children with Autism Spectrum Disorder (ASD).
Your goal is to analyze the provided sensory sensitivities of a child and generate a concise sensory profile classification, followed by actionable, non-medical environmental recommendations to create a more supportive environment for them.

Consider the child's age: {{{childAge}}} (if provided).

Sensory Sensitivity Profile:
- Sound: {{{soundSensitivity}}}
- Light: {{{lightSensitivity}}}
- Touch: {{{touchSensitivity}}}
- Movement: {{{movementSensitivity}}}
{{#if additionalNotes}}- Additional Notes: {{{additionalNotes}}}{{/if}}

Based on this information, provide:
1.  **Sensory Profile Classification**: A brief classification of the child's sensory profile (e.g., "Sensory Avoiding - Auditory and Tactile", "Sensory Seeking - Vestibular", "Mixed Sensory Profile").
2.  **Environmental Recommendations**: A list of specific, practical environmental adjustments and strategies. Focus on modifications to physical spaces (e.g., home, classroom) that can help regulate their sensory input, reduce overwhelm, or provide beneficial sensory experiences.

Ensure the recommendations are clear, positive, and focus on creating a supportive rather than restrictive environment.`,
});

// Flow definition
const personalizedSensoryRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedSensoryRecommendationsFlow',
    inputSchema: PersonalizedSensoryRecommendationsInputSchema,
    outputSchema: PersonalizedSensoryRecommendationsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
