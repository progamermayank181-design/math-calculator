'use server';

/**
 * @fileOverview A math hint AI agent.
 *
 * - getMathHint - A function that provides hints for mathematical calculations.
 * - GetMathHintInput - The input type for the getMathHint function.
 * - GetMathHintOutput - The return type for the getMathHint function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetMathHintInputSchema = z.object({
  calculation: z
    .string()
    .describe('The current mathematical calculation entered by the user.'),
});
export type GetMathHintInput = z.infer<typeof GetMathHintInputSchema>;

const GetMathHintOutputSchema = z.object({
  hint: z.string().describe('A helpful hint to guide the user towards the correct solution.'),
});
export type GetMathHintOutput = z.infer<typeof GetMathHintOutputSchema>;

export async function getMathHint(input: GetMathHintInput): Promise<GetMathHintOutput> {
  return getMathHintFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getMathHintPrompt',
  input: {schema: GetMathHintInputSchema},
  output: {schema: GetMathHintOutputSchema},
  prompt: `You are a helpful AI assistant that provides hints for mathematical calculations.

  You are assisting a user who is trying to solve the following calculation:
  {{calculation}}

  Provide a hint that guides the user towards the correct solution, especially if they are following a flawed or inefficient strategy. The hint should be incremental and specific to the user's current calculation. Avoid giving the complete solution directly.
  If the calculation is already correct or does not require a hint, indicate that no hint is needed.
  Be concise and avoid unnecessary explanations. If the user input is not a calculation, then gently indicate to the user that they should enter a math calculation.
  `,
});

const getMathHintFlow = ai.defineFlow(
  {
    name: 'getMathHintFlow',
    inputSchema: GetMathHintInputSchema,
    outputSchema: GetMathHintOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
