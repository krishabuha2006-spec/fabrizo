import { Router } from 'express';
import { z } from 'zod';
import { chatLimiter } from '../middleware/rateLimit.js';
import { streamChatResponse } from '../services/aiChatService.js';
import { ChatLog } from '../models/ChatLog.js';
import { Lead } from '../models/Lead.js';
import { sendInquiryEmails } from '../services/emailService.js';
import { dispatchLeadToCRM } from '../services/crmService.js';

const router = Router();

const chatBodySchema = z.object({
  sessionId: z.string().min(4).max(100),
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1).max(1500),
      })
    )
    .min(1)
    .max(30),
});

router.post('/', chatLimiter, async (req, res) => {
  const parsed = chatBodySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid chat payload' });
  }

  const { sessionId, messages } = parsed.data;

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  try {
    const reply = await streamChatResponse({ messages, res });

    const lastUserMsg = messages[messages.length - 1];
    await ChatLog.findOneAndUpdate(
      { sessionId },
      {
        $setOnInsert: { sessionId },
        $push: {
          messages: {
            $each: [
              { role: 'user', content: lastUserMsg.content },
              { role: 'assistant', content: reply },
            ],
          },
        },
      },
      { upsert: true, new: true }
    );
  } catch (err) {
    console.error('[Chat] Stream error:', err.message);
    res.write(`data: ${JSON.stringify({ error: 'Unable to process request right now.' })}\n\n`);
  } finally {
    res.end();
  }
});

const chatLeadSchema = z.object({
  sessionId: z.string().min(4).max(100),
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().max(150).optional().default(''),
  email: z.string().trim().email(),
  phone: z.string().trim().min(7).max(25),
  city: z.string().trim().min(2).max(100),
  product: z.string().trim().max(200).optional().default(''),
  message: z.string().trim().max(1000).optional().default('Captured from AI Chat Assistant'),
});

router.post('/lead', chatLimiter, async (req, res, next) => {
  try {
    const parsed = chatLeadSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.flatten().fieldErrors,
      });
    }
    const d = parsed.data;
    const lead = await Lead.create({
      type: 'chat',
      name: d.name,
      company: d.company,
      email: d.email,
      phone: d.phone,
      city: d.city,
      product: d.product,
      message: d.message,
      sourcePage: '/chat-widget',
    });

    await ChatLog.findOneAndUpdate(
      { sessionId: d.sessionId },
      { leadCaptured: true, leadId: lead._id }
    );

    Promise.allSettled([sendInquiryEmails(lead), dispatchLeadToCRM(lead)]).catch(() => {});

    res.status(201).json({ success: true, id: lead._id });
  } catch (err) {
    next(err);
  }
});

export default router;

