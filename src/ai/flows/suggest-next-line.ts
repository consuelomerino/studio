'use server';

/**
 * @fileOverview AI-powered Selenium code suggestion flow.
 *
 * - suggestNextLine - A function that suggests the next line of Selenium code.
 * - SuggestNextLineInput - The input type for the suggestNextLine function.
 * - SuggestNextLineOutput - The return type for the suggestNextLine function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNextLineInputSchema = z.object({
  currentCode: z
    .string()
    .describe('The current Selenium code in the editor.'),
});
export type SuggestNextLineInput = z.infer<typeof SuggestNextLineInputSchema>;

const SuggestNextLineOutputSchema = z.object({
  suggestedCode: z.string().describe('The suggested next line of Selenium code.'),
});
export type SuggestNextLineOutput = z.infer<typeof SuggestNextLineOutputSchema>;

export async function suggestNextLine(input: SuggestNextLineInput): Promise<SuggestNextLineOutput> {
  return suggestNextLineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNextLinePrompt',
  input: {schema: SuggestNextLineInputSchema},
  output: {schema: SuggestNextLineOutputSchema},
  prompt: `You are an AI code assistant that helps users write Selenium tests.

  Based on the current code, suggest the next line of code that would logically follow.

  Current Code:
  {{currentCode}}

  Suggested Next Line:`,
});

const suggestNextLineFlow = ai.defineFlow(
  {
    name: 'suggestNextLineFlow',
    inputSchema: SuggestNextLineInputSchema,
    outputSchema: SuggestNextLineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
