import { Router } from 'express';
import { inquiryLimiter } from '../middleware/rateLimit.js';
import { upload, persistUploadedFile } from '../middleware/upload.js';
import { generalInquirySchema, productInquirySchema } from '../validation/schemas.js';
import { verifyTurnstile } from '../services/captchaService.js';
import { sendInquiryEmails } from '../services/emailService.js';
import { dispatchLeadToCRM } from '../services/crmService.js';
import { Lead } from '../models/Lead.js';

const router = Router();

router.post('/', inquiryLimiter, upload.single('attachment'), async (req, res, next) => {
  try {
    const rawType = req.body?.type === 'product' ? 'product' : 'general';
    const schema = rawType === 'product' ? productInquirySchema : generalInquirySchema;

    let parsedBody = { ...req.body };
    if (typeof parsedBody.exportDetails === 'string') {
      try {
        parsedBody.exportDetails = JSON.parse(parsedBody.exportDetails);
      } catch {
        delete parsedBody.exportDetails;
      }
    }

    const result = schema.safeParse(parsedBody);
    if (!result.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: result.error.flatten().fieldErrors,
      });
    }

    const data = result.data;
    if (data.honeypot) {
      return res.status(400).json({ error: 'Spam check failed' });
    }

    const captchaOk = await verifyTurnstile(data.turnstileToken, req.ip);
    if (!captchaOk) {
      return res.status(400).json({ error: 'Security verification failed. Please try again.' });
    }

    const fileUrl = req.file ? await persistUploadedFile(req.file) : '';

    const utm = {
      source: req.body?.utmSource || '',
      medium: req.body?.utmMedium || '',
      campaign: req.body?.utmCampaign || '',
    };

    const referenceNumber = `AF-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    const lead = await Lead.create({
      referenceNumber,
      type: data.type,
      subject: data.subject || '',
      name: data.name,
      company: data.company || '',
      email: data.email,
      phone: data.phone,
      city: data.city,
      state: data.state || '',
      country: data.country || 'India',
      product: data.product || '',
      quantity: data.quantity || '',
      unit: data.unit || '',
      requiredByDate: data.requiredByDate || '',
      shade: data.shade || '',
      requestSample: Boolean(data.requestSample),
      fileUrl,
      message: data.message || '',
      mode: data.mode || 'domestic',
      exportDetails: data.exportDetails || undefined,
      sourcePage: data.sourcePage || '/',
      utm,
    });

    // Fire emails & CRM webhook without blocking response
    Promise.allSettled([sendInquiryEmails(lead), dispatchLeadToCRM(lead)]).catch((err) =>
      console.error('[Inquiry] Post-save hook error:', err.message)
    );

    res.status(201).json({
      success: true,
      id: lead._id,
      referenceNumber,
      message: `We reply within 24 business hours. Reference: ${referenceNumber}`,
    });
  } catch (err) {
    next(err);
  }
});

export default router;

