'use server';

import { symptomChecker } from '@/ai/flows/ai-symptom-checker';
import { z } from 'zod';

const FormSchema = z.object({
  symptoms: z.string().min(10, { message: 'Please describe your symptoms in at least 10 characters.' }),
});

type State = {
  analysis: {
    suggestedSpecialties: string;
    triageAdvice: string;
  } | null;
  error: string | null;
};

export async function getSymptomAnalysis(prevState: State, formData: FormData): Promise<State> {
  const rawData = {
    symptoms: formData.get('symptoms'),
  };

  const validatedFields = FormSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      analysis: null,
      error: validatedFields.error.flatten().fieldErrors.symptoms?.[0] || 'Invalid input.',
    };
  }

  try {
    const result = await symptomChecker(validatedFields.data);
    return { analysis: result, error: null };
  } catch (e) {
    console.error(e);
    return { analysis: null, error: 'Failed to get analysis from AI. Please try again.' };
  }
}
