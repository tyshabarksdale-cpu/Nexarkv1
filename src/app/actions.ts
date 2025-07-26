
'use server';

import { z } from 'zod';
import { personalizedEmailNurture } from '@/ai/flows/personalized-email-nurture';

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormState = {
  success?: string;
  error?: string;
};

export async function submitContactForm(
  values: z.infer<typeof contactFormSchema>
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Invalid data. Please check your entries.' };
  }

  const { name, email, phone, message } = validatedFields.data;

  try {
    // Call the GenAI flow to generate a personalized email.
    // In a real application, you would then use a service like Resend or Nodemailer
    // to send this email.
    const emailContent = await personalizedEmailNurture({
      leadName: name,
      leadEmail: email,
      leadPhone: phone,
      leadMessage: message,
      serviceOfInterest: 'General Inquiry from Contact Form',
    });

    console.log('--- Personalized Email Generated ---');
    console.log('Subject:', emailContent.emailSubject);
    console.log('Body:', emailContent.emailBody);
    console.log('------------------------------------');
    
    // Here you would also integrate with a CRM like GoHighLevel.
    // e.g., await saveToCRM({ name, email, phone });

    return { success: 'Thank you for your message! We will be in touch shortly.' };
  } catch (error) {
    console.error('Error in contact form submission:', error);
    return { error: 'Something went wrong on our end. Please try again later.' };
  }
}
