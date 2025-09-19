'use server';

import { smartAppointmentBooking } from '@/ai/flows/smart-appointment-booking';
import { z } from 'zod';

const FormSchema = z.object({
  symptoms: z.string().min(10, { message: 'Please describe your symptoms in at least 10 characters.' }),
  availableDoctors: z.array(z.string()).optional(),
  preferredDays: z.array(z.string()).optional(),
  preferredTimes: z.array(z.string()).optional(),
});

type State = {
  suggestion: {
    suggestedAppointmentTime: string;
    reasoning: string;
  } | null;
  error: string | null;
};

export async function getBookingSuggestion(prevState: State, formData: FormData): Promise<State> {
  const rawData = {
    symptoms: formData.get('symptoms'),
    availableDoctors: formData.getAll('availableDoctors'),
    preferredDays: formData.getAll('preferredDays'),
    preferredTimes: formData.getAll('preferredTimes'),
  };

  const validatedFields = FormSchema.safeParse({
    symptoms: rawData.symptoms,
    availableDoctors: rawData.availableDoctors.length > 0 ? rawData.availableDoctors as string[] : undefined,
    preferredDays: rawData.preferredDays.length > 0 ? rawData.preferredDays as string[] : undefined,
    preferredTimes: rawData.preferredTimes.length > 0 ? rawData.preferredTimes as string[] : undefined,
  });

  if (!validatedFields.success) {
    return {
      suggestion: null,
      error: validatedFields.error.flatten().fieldErrors.symptoms?.[0] || 'Invalid input.',
    };
  }

  try {
    const result = await smartAppointmentBooking(validatedFields.data);
    return { suggestion: result, error: null };
  } catch (e) {
    console.error(e);
    return { suggestion: null, error: 'Failed to get suggestion from AI. Please try again.' };
  }
}
