'use server';
/**
 * @fileOverview Provides an AI Care Assistant chatbot that offers structured, non-medical advice
 * to caregivers regarding challenging situations or understanding a child's behavior.
 *
 * - caregiverChatbotAssistance - The main function to interact with the AI chatbot.
 * - CaregiverChatbotAssistanceInput - The input type for the caregiverChatbotAssistance function.
 * - CaregiverChatbotAssistanceOutput - The return type for the caregiverChatbotAssistance function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CaregiverChatbotAssistanceInputSchema = z.object({
  question: z.string().describe('The caregiver\'s question or description of a challenging situation.'),
});
export type CaregiverChatbotAssistanceInput = z.infer<typeof CaregiverChatbotAssistanceInputSchema>;

const CaregiverChatbotAssistanceOutputSchema = z.object({
  possibleCause: z.string().describe('Possible reasons or context for the observed behavior or situation.'),
  immediateActionSteps: z.string().describe('Step-by-step actions to take immediately to address the situation.'),
  preventiveSuggestions: z.string().describe('Suggestions for long-term strategies or changes to prevent similar situations in the future.'),
  disclaimer: z.string().describe('A disclaimer stating that the advice is non-medical and for informational purposes only.').default('This advice is for informational purposes only and is not a substitute for professional medical or therapeutic advice. Always consult with a qualified professional for personalized guidance.'),
});
export type CaregiverChatbotAssistanceOutput = z.infer<typeof CaregiverChatbotAssistanceOutputSchema>;

export async function caregiverChatbotAssistance(input: CaregiverChatbotAssistanceInput): Promise<CaregiverChatbotAssistanceOutput> {
  return caregiverChatbotAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'caregiverChatbotAssistancePrompt',
  input: { schema: CaregiverChatbotAssistanceInputSchema },
  output: { schema: CaregiverChatbotAssistanceOutputSchema },
  prompt: `You are an AI-powered autism support assistant named SpectrumCare AI. Your goal is to provide calm, step-by-step, non-medical guidance and suggestions to caregivers of children with Autism Spectrum Disorder (ASD).
Always respond in a compassionate, understanding, and reassuring tone.

The caregiver has the following question or observation:
"""
{{{question}}}
"""

Analyze the situation and provide structured advice focusing on:
1.  **Possible Cause**: Offer potential reasons or contexts for the child's behavior.
2.  **Immediate Action Steps**: Suggest practical, step-by-step actions the caregiver can take right now.
3.  **Preventive Suggestions**: Provide long-term strategies or environmental adjustments to help prevent similar situations.

Ensure your response explicitly includes a disclaimer stating that the advice is non-medical and for informational purposes only. Do not provide diagnostic information or medical recommendations.

Format your response as a JSON object with the keys 'possibleCause', 'immediateActionSteps', 'preventiveSuggestions', and 'disclaimer'.`,
});

const caregiverChatbotAssistanceFlow = ai.defineFlow(
  {
    name: 'caregiverChatbotAssistanceFlow',
    inputSchema: CaregiverChatbotAssistanceInputSchema,
    outputSchema: CaregiverChatbotAssistanceOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
