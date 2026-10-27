import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'Name must be at least 2 characters long' })
    .max(100, { message: 'Name cannot exceed 100 characters' }),
  email: z
    .string()
    .email({ message: 'Please enter a valid email address' }),
  project: z
    .string()
    .min(2, { message: 'Project subject must be at least 2 characters' })
    .max(120, { message: 'Project subject cannot exceed 120 characters' }),
  message: z
    .string()
    .min(10, { message: 'Message must be at least 10 characters long' })
    .max(2000, { message: 'Message cannot exceed 2000 characters' }),
  honeypot: z.string().max(0, { message: 'Spam detected' }).optional(),
});
