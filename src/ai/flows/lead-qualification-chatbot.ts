'use server';

/**
 * @fileOverview An AI chatbot for lead qualification, answering FAQs, and scheduling appointments.
 *
 * - leadQualificationChatbot - A function that handles the chatbot interaction.
 * - LeadQualificationChatbotInput - The input type for the leadQualificationChatbot function.
 * - LeadQualificationChatbotOutput - The return type for the leadQualificationChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LeadQualificationChatbotInputSchema = z.object({
  message: z.string().describe('The user message to the chatbot.'),
});
export type LeadQualificationChatbotInput = z.infer<typeof LeadQualificationChatbotInputSchema>;

const LeadQualificationChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user message.'),
});
export type LeadQualificationChatbotOutput = z.infer<typeof LeadQualificationChatbotOutputSchema>;

export async function leadQualificationChatbot(input: LeadQualificationChatbotInput): Promise<LeadQualificationChatbotOutput> {
  return leadQualificationChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'leadQualificationChatbotPrompt',
  input: {schema: LeadQualificationChatbotInputSchema},
  output: {schema: LeadQualificationChatbotOutputSchema},
  prompt: `You are an AI chatbot for Nexark AI Navigator. Your purpose is to qualify leads,
answer frequently asked questions about Nexark AI Navigator's services, and schedule an appointment
for an initial consultation.

Use the following information to answer questions and qualify leads:

Nexark AI Navigator helps businesses leverage AI to improve their operations and achieve their goals.
We offer AI Opportunity Assessments and a 4-Phase Project Model.

To schedule an appointment, ask for the user's name, email, and phone number.  Once you have
that information, suggest booking a meeting using Calendly or Acuity.

Current conversation:

{{message}}`,
});

const leadQualificationChatbotFlow = ai.defineFlow(
  {
    name: 'leadQualificationChatbotFlow',
    inputSchema: LeadQualificationChatbotInputSchema,
    outputSchema: LeadQualificationChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
