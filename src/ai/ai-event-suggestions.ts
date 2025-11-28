'use server';

/**
 * @fileOverview An AI-powered event suggestion flow.
 *
 * - suggestEvents - A function that suggests relevant events and discussions to users.
 * - SuggestEventsInput - The input type for the suggestEvents function.
 * - SuggestEventsOutput - The return type for the suggestEvents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestEventsInputSchema = z.object({
  userProfile: z
    .string()
    .describe('The profile information of the user, including interests and past activities.'),
  availableEvents: z
    .string()
    .describe('A list of available events and discussions with descriptions.'),
});
export type SuggestEventsInput = z.infer<typeof SuggestEventsInputSchema>;

const SuggestEventsOutputSchema = z.object({
  suggestedEvents: z
    .string()
    .describe('A list of events and discussions suggested for the user.'),
});
export type SuggestEventsOutput = z.infer<typeof SuggestEventsOutputSchema>;

export async function suggestEvents(input: SuggestEventsInput): Promise<SuggestEventsOutput> {
  return suggestEventsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestEventsPrompt',
  input: {schema: SuggestEventsInputSchema},
  output: {schema: SuggestEventsOutputSchema},
  prompt: `You are an AI assistant that suggests relevant events and discussions to users based on their profile and available events.

  User Profile: {{{userProfile}}}
  Available Events: {{{availableEvents}}}

  Based on the user profile and available events, suggest the most relevant events and discussions for the user. Return a list of the suggested events.
  `,
});

const suggestEventsFlow = ai.defineFlow(
  {
    name: 'suggestEventsFlow',
    inputSchema: SuggestEventsInputSchema,
    outputSchema: SuggestEventsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
