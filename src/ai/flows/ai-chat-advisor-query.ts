'use server';
/**
 * @fileOverview An AI career advisor that provides personalized advice and guidance based on user input.
 *
 * - aiChatAdvisorQuery - A function that handles the AI career advisor query process.
 * - AIChatAdvisorQueryInput - The input type for the aiChatAdvisorQuery function.
 * - AIChatAdvisorQueryOutput - The return type for the aiChatAdvisorQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatAdvisorQueryInputSchema = z.object({
  query: z.string().describe('The user\'s question or request for career advice.'),
});
export type AIChatAdvisorQueryInput = z.infer<typeof AIChatAdvisorQueryInputSchema>;

const AIChatAdvisorQueryOutputSchema = z.object({
  response: z.string().describe('The AI career advisor\'s personalized advice or answer.'),
});
export type AIChatAdvisorQueryOutput = z.infer<typeof AIChatAdvisorQueryOutputSchema>;

export async function aiChatAdvisorQuery(input: AIChatAdvisorQueryInput): Promise<AIChatAdvisorQueryOutput> {
  return aiChatAdvisorQueryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatAdvisorQueryPrompt',
  input: {schema: AIChatAdvisorQueryInputSchema},
  output: {schema: AIChatAdvisorQueryOutputSchema},
  prompt: `You are the CareerCompass AI Advisor, an expert in technology domains and career paths. Your goal is to provide personalized, helpful, and insightful advice to students who are exploring technology careers. Be encouraging, informative, and guide them based on their questions.

User's question: {{{query}}}`,
});

const aiChatAdvisorQueryFlow = ai.defineFlow(
  {
    name: 'aiChatAdvisorQueryFlow',
    inputSchema: AIChatAdvisorQueryInputSchema,
    outputSchema: AIChatAdvisorQueryOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
