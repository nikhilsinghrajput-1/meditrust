'use server';

/**
 * @fileOverview An AI-powered symptom checker flow.
 *
 * - symptomChecker - A function that takes a description of symptoms and suggests appropriate medical specialties.
 * - SymptomCheckerInput - The input type for the symptomChecker function.
 * - SymptomCheckerOutput - The return type for the symptomChecker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SymptomCheckerInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A detailed description of the symptoms the user is experiencing.'),
});
export type SymptomCheckerInput = z.infer<typeof SymptomCheckerInputSchema>;

const SymptomCheckerOutputSchema = z.object({
  suggestedSpecialties: z
    .string()
    .describe(
      'A comma-separated list of medical specialties that would be appropriate for the described symptoms.'
    ),
  triageAdvice: z
    .string()
    .describe(
      'Based on the symptoms, give brief advice on the level of urgency, e.g., whether to seek immediate care, see a doctor in a few days, or monitor symptoms at home.'
    ),
});
export type SymptomCheckerOutput = z.infer<typeof SymptomCheckerOutputSchema>;

export async function symptomChecker(input: SymptomCheckerInput): Promise<SymptomCheckerOutput> {
  return symptomCheckerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'symptomCheckerPrompt',
  input: {schema: SymptomCheckerInputSchema},
  output: {schema: SymptomCheckerOutputSchema},
  prompt: `You are an AI-powered symptom checker that helps users triage their condition and suggests appropriate medical specialties.

  Based on the following description of symptoms, suggest appropriate medical specialties and give brief advice on the level of urgency.

  Symptoms: {{{symptoms}}}
  `,
});

const symptomCheckerFlow = ai.defineFlow(
  {
    name: 'symptomCheckerFlow',
    inputSchema: SymptomCheckerInputSchema,
    outputSchema: SymptomCheckerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
