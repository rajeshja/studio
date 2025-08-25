'use server';

/**
 * @fileOverview Suggests relevant location-based weather events for a given time of year.
 *
 * - suggestWeatherEvents - A function that suggests weather events.
 * - SuggestWeatherEventsInput - The input type for the suggestWeatherEvents function.
 * - SuggestWeatherEventsOutput - The return type for the suggestWeatherEvents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestWeatherEventsInputSchema = z.object({
  location: z.string().describe('The location to suggest weather events for.'),
  month: z.string().describe('The month to suggest weather events for (e.g., January, February).'),
  year: z.string().describe('The year to suggest weather events for (e.g., 2024).'),
});
export type SuggestWeatherEventsInput = z.infer<typeof SuggestWeatherEventsInputSchema>;

const SuggestWeatherEventsOutputSchema = z.object({
  events: z.array(z.string()).describe('A list of suggested weather events for the given location and time of year.'),
});
export type SuggestWeatherEventsOutput = z.infer<typeof SuggestWeatherEventsOutputSchema>;

export async function suggestWeatherEvents(input: SuggestWeatherEventsInput): Promise<SuggestWeatherEventsOutput> {
  return suggestWeatherEventsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestWeatherEventsPrompt',
  input: {schema: SuggestWeatherEventsInputSchema},
  output: {schema: SuggestWeatherEventsOutputSchema},
  prompt: `You are a helpful assistant that suggests relevant weather events for a given location and time of year.

  Location: {{location}}
  Month: {{month}}
  Year: {{year}}

  Suggest a list of weather events that are likely to occur in the given location during the specified month and year. Return the list in simple string format.
  For example:
  - Heat Wave
  - Heavy Rain
  - Thunderstorms`,
});

const suggestWeatherEventsFlow = ai.defineFlow(
  {
    name: 'suggestWeatherEventsFlow',
    inputSchema: SuggestWeatherEventsInputSchema,
    outputSchema: SuggestWeatherEventsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
