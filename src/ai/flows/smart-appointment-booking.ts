'use server';

/**
 * @fileOverview Implements the Smart Appointment Booking flow, which uses AI to suggest optimal appointment times based on patient symptoms and doctor availability.
 *
 * - smartAppointmentBooking - A function that handles the smart appointment booking process.
 * - SmartAppointmentBookingInput - The input type for the smartAppointmentBooking function.
 * - SmartAppointmentBookingOutput - The return type for the smartAppointmentBooking function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartAppointmentBookingInputSchema = z.object({
  symptoms: z.string().describe('A description of the patient\'s symptoms.'),
  availableDoctors: z.array(z.string()).describe('A list of available doctors.'),
  preferredDays: z.array(z.string()).optional().describe('A list of preferred days of the week.'),
  preferredTimes: z.array(z.string()).optional().describe('A list of preferred times of day.'),
});

export type SmartAppointmentBookingInput = z.infer<typeof SmartAppointmentBookingInputSchema>;

const SmartAppointmentBookingOutputSchema = z.object({
  suggestedAppointmentTime: z.string().describe('The suggested appointment time based on the symptoms and doctor availability.'),
  reasoning: z.string().describe('The reasoning behind the suggested appointment time.'),
});

export type SmartAppointmentBookingOutput = z.infer<typeof SmartAppointmentBookingOutputSchema>;

export async function smartAppointmentBooking(input: SmartAppointmentBookingInput): Promise<SmartAppointmentBookingOutput> {
  return smartAppointmentBookingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartAppointmentBookingPrompt',
  input: {schema: SmartAppointmentBookingInputSchema},
  output: {schema: SmartAppointmentBookingOutputSchema},
  prompt: `You are an AI assistant that suggests the best appointment time for a patient based on their symptoms and doctor availability.

  Symptoms: {{{symptoms}}}
  Available Doctors: {{#each availableDoctors}}{{{this}}}, {{/each}}
  Preferred Days: {{#if preferredDays}}{{#each preferredDays}}{{{this}}}, {{/each}}{{else}}Any{{/if}}
  Preferred Times: {{#if preferredTimes}}{{#each preferredTimes}}{{{this}}}, {{/each}}{{else}}Any{{/if}}

  Suggest an appointment time and explain your reasoning.`,
});

const smartAppointmentBookingFlow = ai.defineFlow(
  {
    name: 'smartAppointmentBookingFlow',
    inputSchema: SmartAppointmentBookingInputSchema,
    outputSchema: SmartAppointmentBookingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

