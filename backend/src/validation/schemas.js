import { z } from 'zod';

export const generalInquirySchema = z.object({
  type: z.literal('general').default('general'),
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  company: z.string().trim().max(150).optional().default(''),
  email: z.string().trim().email('Valid email is required'),
  phone: z.string().trim().min(7, 'Valid phone number is required').max(25),
  city: z.string().trim().min(2, 'City is required').max(100),
  state: z.string().trim().max(100).optional().default(''),
  country: z.string().trim().max(100).optional().default('India'),
  subject: z.string().trim().max(200).optional().default(''),
  message: z.string().trim().min(5, 'Please enter a brief message').max(2000),
  mode: z.enum(['domestic', 'export']).optional().default('domestic'),
  sourcePage: z.string().optional().default('/contact'),
  honeypot: z.string().max(0, 'Spam detected').optional().default(''),
  turnstileToken: z.string().optional().default(''),
});

export const productInquirySchema = z.object({
  type: z.literal('product').default('product'),
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  company: z.string().trim().min(2, 'Company name is required').max(150),
  email: z.string().trim().email('Valid email is required'),
  phone: z.string().trim().min(7, 'Valid phone number is required').max(25),
  city: z.string().trim().min(2, 'City is required').max(100),
  state: z.string().trim().max(100).optional().default(''),
  country: z.string().trim().max(100).optional().default('India'),
  product: z.string().trim().min(1, 'Product is required').max(200),
  quantity: z.string().trim().min(1, 'Estimated quantity is required').max(50),
  unit: z.enum(['meter', 'thaan', 'kg', 'yards']).default('meter'),
  requiredByDate: z.string().trim().max(40).optional().default(''),
  shade: z.string().trim().max(100).optional().default(''),
  requestSample: z.union([z.boolean(), z.string()]).transform((v) => v === true || v === 'true').optional().default(false),
  message: z.string().trim().max(2000).optional().default(''),
  mode: z.enum(['domestic', 'export']).optional().default('domestic'),
  exportDetails: z
    .object({
      hsCode: z.string().optional().default(''),
      incoterms: z.string().optional().default(''),
      port: z.string().optional().default(''),
    })
    .optional(),
  sourcePage: z.string().optional().default('/products'),
  honeypot: z.string().max(0, 'Spam detected').optional().default(''),
  turnstileToken: z.string().optional().default(''),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6),
});

