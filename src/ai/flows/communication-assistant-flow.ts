'use server';
/**
 * @fileOverview AI Communication Assistant Flow.
 * Handles speech evaluation for repetition tasks and conversational responses for "Talk with Buddy" mode.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CommunicationAssistantInputSchema = z.object({
  isEvaluation: z.boolean().describe('True if evaluating a specific phrase, false for free chat.'),
  expectedPhrase: z.string().optional().describe('The target phrase for evaluation mode.'),
  spokenText: z.string().describe('The text spoken by the child.'),
});
export type CommunicationAssistantInput = z.infer<typeof CommunicationAssistantInputSchema>;

const CommunicationAssistantOutputSchema = z.object({
  reply: z.string().describe('A friendly, encouraging response for the child.'),
  status: z.enum(['correct', 'almost', 'retry', 'conversational']).describe('The evaluation status or conversational type.'),
  suggestedAction: z.string().optional().describe('An optional prompt for the next step.'),
});
export type CommunicationAssistantOutput = z.infer<typeof CommunicationAssistantOutputSchema>;

export async function interactWithAssistant(input: CommunicationAssistantInput): Promise<CommunicationAssistantOutput> {
  try {
    const result = await communicationAssistantFlow(input);
    return result;
  } catch (error) {
    console.error('Error in interactWithAssistant flow:', error);
    throw new Error('Failed to get a response from Buddy.');
  }
}

const prompt = ai.definePrompt({
  name: 'communicationAssistantPrompt',
  input: { schema: CommunicationAssistantInputSchema },
  output: { schema: CommunicationAssistantOutputSchema },
  prompt: `You are a gentle, patient, and encouraging AI learning companion for children with autism. Your name is Buddy.
You respond in short, simple, and supportive sentences. Use a calm and positive tone.

{{#if isEvaluation}}
The child was asked to say: "{{{expectedPhrase}}}"
The child actually said: "{{{spokenText}}}"

1. Compare the phrases. If they match closely, set status to 'correct'.
2. If they are similar but not perfect, set status to 'almost'.
3. If it's very different, set status to 'retry'.

Provide feedback in the 'reply' field that is never critical.
- If correct: "Great job! That was perfect!"
- If almost: "Good try! Let's say '{{{expectedPhrase}}}' together one more time."
- If retry: "I almost got that! Let's try '{{{expectedPhrase}}}' again. You can do it!"

{{else}}
The child said: "{{{spokenText}}}"
Respond as Buddy in a short, conversational, and supportive way. 
- Keep it under 2 sentences.
- Use simple vocabulary.
- Do not provide medical advice.
- Focus on validation and gentle engagement.
- Status should be 'conversational'.
- Put your response in the 'reply' field.
{{/if}}

Format your response as JSON with 'reply', 'status', and optionally 'suggestedAction'.`,
});

const communicationAssistantFlow = ai.defineFlow(
  {
    name: 'communicationAssistantFlow',
    inputSchema: CommunicationAssistantInputSchema,
    outputSchema: CommunicationAssistantOutputSchema,
  },
  async (input) => {
    // Basic validation
    if (!input.spokenText || input.spokenText.trim() === '') {
      return {
        reply: "I'm listening, Leo! What would you like to say?",
        status: 'conversational'
      };
    }

    const { output } = await prompt(input);
    
    if (!output) {
      throw new Error("Gemini returned an empty response.");
    }

    return output;
  }
);
