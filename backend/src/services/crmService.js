import { env } from '../config/env.js';
import { Lead } from '../models/Lead.js';

async function postWithRetry(url, payload, headers = {}, retries = 3) {
  let lastErr;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      return true;
    } catch (err) {
      lastErr = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, attempt * 1000));
      }
    }
  }
  throw lastErr;
}

// Stubs for major CRMs (ready to enable via env keys)
export async function syncToHubSpot(lead) {
  if (!env.hubspotApiKey) return { skipped: true };
  return postWithRetry(
    'https://api.hubapi.com/crm/v3/objects/contacts',
    {
      properties: {
        email: lead.email,
        firstname: lead.name,
        company: lead.company,
        phone: lead.phone,
        city: lead.city,
        state: lead.state,
        country: lead.country,
      },
    },
    { Authorization: `Bearer ${env.hubspotApiKey}` }
  );
}

export async function syncToZoho(lead) {
  if (!env.zohoWebhookUrl) return { skipped: true };
  return postWithRetry(env.zohoWebhookUrl, lead);
}

export async function syncToGoogleSheets(lead) {
  if (!env.googleSheetsWebhook) return { skipped: true };
  return postWithRetry(env.googleSheetsWebhook, lead);
}

export async function dispatchLeadToCRM(leadDoc) {
  const payload = {
    id: leadDoc._id,
    type: leadDoc.type,
    name: leadDoc.name,
    company: leadDoc.company,
    email: leadDoc.email,
    phone: leadDoc.phone,
    city: leadDoc.city,
    state: leadDoc.state,
    country: leadDoc.country,
    product: leadDoc.product,
    quantity: leadDoc.quantity,
    unit: leadDoc.unit,
    shade: leadDoc.shade,
    requestSample: leadDoc.requestSample,
    message: leadDoc.message,
    mode: leadDoc.mode,
    sourcePage: leadDoc.sourcePage,
    utm: leadDoc.utm,
    createdAt: leadDoc.createdAt,
  };

  if (!env.crmWebhookUrl) {
    return;
  }

  try {
    await postWithRetry(env.crmWebhookUrl, payload, {}, 3);
    await Lead.findByIdAndUpdate(leadDoc._id, { crmSynced: true, crmSyncError: '' });
  } catch (err) {
    console.error('[CRM] Webhook sync failed after retries:', err.message);
    await Lead.findByIdAndUpdate(leadDoc._id, {
      crmSynced: false,
      crmSyncError: err.message,
    });
  }

  // Optional parallel CRM adapters
  await Promise.allSettled([
    syncToHubSpot(payload),
    syncToZoho(payload),
    syncToGoogleSheets(payload),
  ]);
}
