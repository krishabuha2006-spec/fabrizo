import Anthropic from '@anthropic-ai/sdk';
import { env } from '../config/env.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { Faq } from '../models/Faq.js';

let client = null;
function getAnthropic() {
  if (!env.anthropicApiKey) return null;
  if (!client) client = new Anthropic({ apiKey: env.anthropicApiKey });
  return client;
}

export async function buildBusinessContext() {
  const [categories, products, faqs] = await Promise.all([
    Category.find({ isActive: true }).lean(),
    Product.find({ status: 'published' }).populate('category', 'name slug').lean(),
    Faq.find({ isActive: true }).sort({ order: 1 }).lean(),
  ]);

  const productText = products
    .map((p) => {
      const specs = (p.specs || []).map((s) => `${s.label}: ${s.value}`).join(' | ');
      const shades = (p.shades || []).map((s) => `${s.name} (${s.code || s.hex})`).join(', ');
      return `- ${p.name} (Category: ${p.category?.name || 'Materials'}, Unit: ${p.unit}, MOQ: ${p.moq}, Packaging: ${p.packaging}): ${p.shortDescription} Specs: [${specs}]. Shades: [${shades}]. Export HS Code: ${p.exportDetails?.hsCode || '5407'}`;
    })
    .join('\n');

  const faqText = faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n');

  return `You are the official B2B textile trade assistant for ${env.company.name}, located in ${env.company.city}, ${env.company.state}, ${env.company.country}.
Address: ${env.company.address}
Phone / WhatsApp: ${env.company.phone}
Email: ${env.company.email}
GSTIN: ${env.company.gst}

Categories: ${categories.map((c) => c.name).join(', ')}

Products & Specifications:
${productText}

Frequently Asked Questions:
${faqText}

STRICT RULES:
1. Answer ONLY questions about ${env.company.name}, its products (Grey Material, Dyed Material, or any listed items), specifications, GSM, width, MOQ, shades, samples, delivery, payment terms, domestic/export readiness, and contact details.
2. You understand English, Hindi, Hinglish, and Gujarati. Reply in the same language/script the user used (or clean English/Hinglish if mixed).
3. Keep answers concise, accurate, and B2B-professional. Never invent prices or unverified specs.
4. If the user asks something off-topic (e.g. coding, politics, general trivia) or asks for a custom quote/price not in the catalog, politely explain that you only assist with ${env.company.name}'s textile raw materials and invite them to share their Name, Company, Phone/Email, and City so our sales team can send an exact quote.
5. Encourage qualified buyers to request a sample or submit a quote.`;
}

export async function streamChatResponse({ messages, res }) {
  const anthropic = getAnthropic();
  const systemPrompt = await buildBusinessContext();

  if (!anthropic) {
    // Intelligent business-context fallback when ANTHROPIC_API_KEY is not configured
    const lastUser = messages[messages.length - 1]?.content?.toLowerCase() || '';
    let reply = `Namaste! I am the ${env.company.name} assistant (${env.company.city}). We supply mill-grade Grey Material (MOQ 500m) and Dyed Material (MOQ 300m/shade) for saree and dress manufacturers. Ask me about GSM, widths, MOQ, shades, samples, export, or delivery!`;
    if (lastUser.includes('moq') || lastUser.includes('minimum')) {
      reply = `Our standard MOQ is 500 meters (10 thaans) for Grey Material and 300 meters per shade for Dyed Material. Would you like a sample or rate card? Please share your Name, Phone, and City.`;
    } else if (lastUser.includes('sample') || lastUser.includes('swatch')) {
      reply = `Yes! We dispatch 1-meter swatch cuttings and physical shade cards within 24–48 hours. Please click "Get a Quote" or share your Company Name, Phone, and City here.`;
    } else if (lastUser.includes('price') || lastUser.includes('rate') || lastUser.includes('quote')) {
      reply = `Rates depend on GSM (65–140 GSM), width (44" or 58"), and order volume. Please share your Name, Company, Phone, and required quantity so our ${env.company.city} desk can send today's best mill rate.`;
    } else if (lastUser.includes('export') || lastUser.includes('hs code') || lastUser.includes('fob') || lastUser.includes('cif')) {
      reply = `We are 100% export-ready with HS Codes (540710 for Grey Material, 540752 for Dyed Material), EXW/FOB/CIF Incoterms, and dispatches via Hazira & Nhava Sheva (JNPT) ports.`;
    } else if (lastUser.includes('grey') || lastUser.includes('greige') || lastUser.includes('rfd')) {
      reply = `Our Grey Material is unbleached, loom-state fabric (65–120 GSM, 44" & 58" width, <3% controlled shrinkage) ideal for RFD saree dyeing, digital printing, and dress manufacturing.`;
    } else if (lastUser.includes('dyed') || lastUser.includes('shade') || lastUser.includes('color') || lastUser.includes('colour')) {
      reply = `Our Dyed Material is soft-flow jet dyed with AZO-free dyes (75–140 GSM, Grade 4-5 ISO colour fastness) across 120+ ready shades including Royal Maroon, Imperial Gold, Crimson Sindoor, and Emerald Peacock.`;
    } else if (lastUser.includes('delivery') || lastUser.includes('dispatch') || lastUser.includes('payment') || lastUser.includes('gst')) {
      reply = `Standard dispatch takes 48–72 hours across India with moisture-barrier HDPE packing and instant LR tracking. All orders include 100% GST-compliant B2B billing (GSTIN: ${env.company.gst}).`;
    } else if (lastUser.includes('contact') || lastUser.includes('address') || lastUser.includes('phone') || lastUser.includes('whatsapp') || lastUser.includes('location')) {
      reply = `You can reach ${env.company.name} at ${env.company.address}. Phone/WhatsApp: ${env.company.phone} | Email: ${env.company.email}.`;
    }
    res.write(`data: ${JSON.stringify({ text: reply })}\n\n`);
    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    return reply;
  }

  let fullText = '';
  const stream = await anthropic.messages.stream({
    model: env.anthropicModel,
    max_tokens: 500,
    system: systemPrompt,
    messages: messages.slice(-10).map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.content,
    })),
  });

  for await (const event of stream) {
    if (event.type === 'content_block_delta' && event.delta?.type === 'text_delta') {
      const chunk = event.delta.text;
      fullText += chunk;
      res.write(`data: ${JSON.stringify({ text: chunk })}\n\n`);
    }
  }
  res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  return fullText;
}

