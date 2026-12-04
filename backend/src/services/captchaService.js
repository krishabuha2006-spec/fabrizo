import { env } from '../config/env.js';

export async function verifyTurnstile(token, remoteIp) {
  if (!env.turnstileSecret) {
    return true; // Skip when Turnstile is not configured
  }
  if (!token) {
    return false;
  }
  try {
    const form = new URLSearchParams();
    form.append('secret', env.turnstileSecret);
    form.append('response', token);
    if (remoteIp) form.append('remoteip', remoteIp);

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: form,
    });
    const data = await res.json();
    return Boolean(data.success);
  } catch (err) {
    console.error('[Captcha] Verification error:', err.message);
    return false;
  }
}

