import { z } from 'zod';

export const quoteSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  company: z.string().optional(),
  phone: z.string().min(10, 'Phone number must be at least 10 digits').max(15),
  email: z.string().email('Invalid email address'),
  city: z.string().min(2, 'City is required'),
  requirement: z.string().min(10, 'Please describe your requirement'),
});

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits').max(15),
  subject: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export const projectSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  slug: z.string().min(2, 'Slug is required'),
  location: z.string().min(2, 'Location is required'),
  projectValue: z.string().min(1, 'Project value is required'),
  workType: z.string().min(2, 'Work type is required'),
  description: z.string().optional(),
  image: z.string().optional(),
  galleryImages: z.array(z.string()).optional(),
  clientName: z.string().optional(),
  completionDate: z.string().optional(),
  featured: z.boolean().optional(),
});

export const certificationSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  issuer: z.string().optional(),
  year: z.string().optional(),
  pdfUrl: z.string().optional(),
  imageUrl: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type CertificationInput = z.infer<typeof certificationSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
