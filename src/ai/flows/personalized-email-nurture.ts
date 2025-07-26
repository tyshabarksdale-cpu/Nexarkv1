// src/ai/flows/personalized-email-nurture.ts
'use server';
/**
 * @fileOverview Implements the personalized email nurture flow.
 *
 * - personalizedEmailNurture - A function that generates personalized email content.
 * - PersonalizedEmailNurtureInput - The input type for the personalizedEmailNurture function.
 * - PersonalizedEmailNurtureOutput - The return type for the personalizedEmailNurture function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedEmailNurtureInputSchema = z.object({
  leadName: z.string().describe('The name of the lead.'),
  leadEmail: z.string().email().describe('The email address of the lead.'),
  leadPhone: z.string().optional().describe('The phone number of the lead, if provided.'),
  leadMessage: z.string().describe('The message the lead submitted in the contact form.'),
  companyName: z.string().optional().describe('The name of the lead\'s company, if applicable.'),
  serviceOfInterest: z.string().describe('The service the lead is interested in (e.g., AI Opportunity Assessment).'),
});
export type PersonalizedEmailNurtureInput = z.infer<typeof PersonalizedEmailNurtureInputSchema>;

const PersonalizedEmailNurtureOutputSchema = z.object({
  emailSubject: z.string().describe('The subject line for the personalized email.'),
  emailBody: z.string().describe('The personalized email body content.'),
});
export type PersonalizedEmailNurtureOutput = z.infer<typeof PersonalizedEmailNurtureOutputSchema>;

export async function personalizedEmailNurture(input: PersonalizedEmailNurtureInput): Promise<PersonalizedEmailNurtureOutput> {
  return personalizedEmailNurtureFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedEmailNurturePrompt',
  input: {schema: PersonalizedEmailNurtureInputSchema},
  output: {schema: PersonalizedEmailNurtureOutputSchema},
  prompt: `You are an AI assistant specializing in crafting personalized email nurture sequences for Nexark AI Navigator, an AI consulting company. Your goal is to create engaging and informative emails that encourage leads to engage further with the company's services.

  Based on the information provided about the lead, generate a personalized email subject line and body. Tailor the content to address their specific interests and needs, highlighting the value that Nexark AI Navigator can offer.

  Lead Name: {{{leadName}}}
  Lead Email: {{{leadEmail}}}
  Lead Phone: {{{leadPhone}}}
  Lead Message: {{{leadMessage}}}
  Company Name: {{{companyName}}}
  Service of Interest: {{{serviceOfInterest}}}

  Subject: (A concise and engaging subject line)
  Body: (A personalized email body that addresses the lead's interest in {{{serviceOfInterest}}}, highlights relevant benefits, and includes a clear call to action, such as scheduling a consultation or learning more about Nexark AI Navigator.)`,
});

const personalizedEmailNurtureFlow = ai.defineFlow(
  {
    name: 'personalizedEmailNurtureFlow',
    inputSchema: PersonalizedEmailNurtureInputSchema,
    outputSchema: PersonalizedEmailNurtureOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
