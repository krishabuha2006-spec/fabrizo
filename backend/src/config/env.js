import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  siteUrl: (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),

  company: {
    name: process.env.COMPANY_NAME || 'Aadishiv Fabrizo',
    city: process.env.COMPANY_CITY || 'Surat',
    state: process.env.COMPANY_STATE || 'Gujarat',
    country: process.env.COMPANY_COUNTRY || 'India',
    address:
      process.env.COMPANY_ADDRESS ||
      'Plot 42, Textile Market Road, Ring Road, Surat - 395002',
    phone: process.env.COMPANY_PHONE || '+91-9876543210',
    whatsapp: process.env.COMPANY_WHATSAPP || '919876543210',
    email: process.env.COMPANY_EMAIL || 'sales@aadishivfabrizo.com',
    gst: process.env.COMPANY_GST || '24AABCU9603R1ZM',
  },

  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/aadishiv_fabrizo',

  jwtSecret: process.env.JWT_SECRET || 'dev-fallback-secret-change-in-production-32chars',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@aadishivfabrizo.com',
  adminPassword: process.env.ADMIN_PASSWORD || 'Aadishiv@2026!',

  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 465,
    secure: process.env.SMTP_SECURE !== 'false',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    toEmail: process.env.INQUIRY_TO_EMAIL || process.env.COMPANY_EMAIL || 'sales@yourcompany.com',
  },

  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },

  turnstileSecret: process.env.TURNSTILE_SECRET_KEY || '',
  crmWebhookUrl: process.env.CRM_WEBHOOK_URL || '',
  hubspotApiKey: process.env.HUBSPOT_API_KEY || '',
  zohoWebhookUrl: process.env.ZOHO_CRM_WEBHOOK || '',
  googleSheetsWebhook: process.env.GOOGLE_SHEETS_WEBHOOK || '',

  anthropicApiKey: process.env.ANTHROPIC_API_KEY || '',
  anthropicModel: process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022',
};

