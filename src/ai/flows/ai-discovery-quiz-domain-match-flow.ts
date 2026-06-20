'use server';
/**
 * @fileOverview An AI-powered discovery quiz flow that matches student profiles
 * to suitable technology domains.
 *
 * - aiDiscoveryQuizDomainMatch - A function that handles the discovery quiz and
 *   provides personalized recommendations.
 * - AIDiscoveryQuizDomainMatchInput - The input type for the quiz.
 * - AIDiscoveryQuizDomainMatchOutput - The return type for the quiz results.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDiscoveryQuizDomainMatchInputSchema = z.object({
  userProfile: z
    .string()
    .describe(
      'A detailed description of the user\'s interests, skills, personality, and quiz responses. This should be a consolidated summary of their profile.'
    ),
});
export type AIDiscoveryQuizDomainMatchInput = z.infer<
  typeof AIDiscoveryQuizDomainMatchInputSchema
>;

const AIDiscoveryQuizDomainMatchOutputSchema = z.object({
  recommendedDomains: z
    .array(z.string())
    .describe('A list of technology domains recommended for the user.'),
  explanation: z
    .string()
    .describe('A brief explanation justifying the recommendations.'),
});
export type AIDiscoveryQuizDomainMatchOutput = z.infer<
  typeof AIDiscoveryQuizDomainMatchOutputSchema
>;

export async function aiDiscoveryQuizDomainMatch(
  input: AIDiscoveryQuizDomainMatchInput
): Promise<AIDiscoveryQuizDomainMatchOutput> {
  return aiDiscoveryQuizDomainMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'discoveryQuizDomainMatchPrompt',
  input: {schema: AIDiscoveryQuizDomainMatchInputSchema},
  output: {schema: AIDiscoveryQuizDomainMatchOutputSchema},
  prompt: `You are a sophisticated AI career advisor specializing in guiding students through technology domains. Your task is to analyze the provided user profile, which includes their interests, skills, personality traits, and responses from a discovery quiz.

Based on this information, identify and recommend 3 to 5 technology domains that are the best match for the user. For each recommendation, provide a concise justification.

Consider the following common technology domains: Artificial Intelligence (AI), Machine Learning (ML), Data Science, Cybersecurity, Cloud Computing (e.g., AWS, Azure, GCP), Web Development (Front-end, Back-end, Full-stack), Mobile Development (iOS, Android), DevOps, Game Development, Blockchain, UI/UX Design, and Embedded Systems. You can also suggest other relevant domains if they fit particularly well.

User Profile:
{{{userProfile}}}

---
Please provide your recommendations and explanation in the specified JSON format.`,
});

const aiDiscoveryQuizDomainMatchFlow = ai.defineFlow(
  {
    name: 'aiDiscoveryQuizDomainMatchFlow',
    inputSchema: AIDiscoveryQuizDomainMatchInputSchema,
    outputSchema: AIDiscoveryQuizDomainMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
