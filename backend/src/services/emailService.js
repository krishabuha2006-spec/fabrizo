import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    return null;
  }
  transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass,
    },
  });
  return transporter;
}

function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendInquiryEmails(lead) {
  const mailer = getTransporter();
  if (!mailer) {
    console.log(
      `[Email] SMTP not configured. Logged inquiry ${lead.referenceNumber || ''} from ${lead.email} (${lead.type})`
    );
    return { sent: false, reason: 'SMTP not configured' };
  }

  const companyName = env.company.name;
  const isProduct = lead.type === 'product';
  const ref = esc(lead.referenceNumber || lead._id);
  const subject = isProduct
    ? `[Quote ${ref}] ${lead.product} — ${lead.company || lead.name}`
    : `[Inquiry ${ref}] ${lead.subject || lead.company || lead.name} (${lead.city})`;

  const row = (label, val) =>
    `<tr><td style="padding:8px 12px;border-bottom:1px solid #f1e7dd;font-weight:600;color:#4F1020;width:170px">${label}</td><td style="padding:8px 12px;border-bottom:1px solid #f1e7dd;color:#2A171B">${val}</td></tr>`;

  const htmlToTeam = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #D4A62A;border-radius:10px;overflow:hidden;background:#FBF5F0">
      <div style="background:#240710;color:#F2D675;padding:20px 24px;border-bottom:2px solid #D4A62A">
        <h2 style="margin:0;font-size:18px">${esc(companyName)} — New ${isProduct ? 'Quote Request' : 'General Inquiry'}</h2>
        <p style="margin:4px 0 0;font-size:12px;color:#F6E6A6">Reference: ${ref}</p>
      </div>
      <div style="padding:20px 24px;background:#ffffff">
        <table style="width:100%;border-collapse:collapse;font-size:14px">
          ${row('Reference', ref)}
          ${row('Name', esc(lead.name))}
          ${row('Company', esc(lead.company || 'N/A'))}
          ${row('Email', esc(lead.email))}
          ${row('Phone', esc(lead.phone))}
          ${row('Location', esc([lead.city, lead.state, lead.country].filter(Boolean).join(', ')))}
          ${row('Trade Mode', esc((lead.mode || 'domestic').toUpperCase()))}
          ${lead.subject ? row('Subject', esc(lead.subject)) : ''}
          ${
            isProduct
              ? `
            ${row('Product', esc(lead.product))}
            ${row('Quantity', esc(`${lead.quantity} ${lead.unit}`))}
            ${row('Required By', esc(lead.requiredByDate || 'Flexible'))}
            ${row('Shade Ref', esc(lead.shade || 'Not specified'))}
            ${row('Sample Requested', lead.requestSample ? 'Yes' : 'No')}
            ${lead.fileUrl ? row('Attachment', esc(lead.fileUrl)) : ''}
          `
              : ''
          }
          ${row('Message', esc(lead.message || 'No additional message').replace(/\n/g, '<br/>'))}
        </table>
        <p style="font-size:12px;color:#6E5A5E;margin-top:16px">Source page: ${esc(lead.sourcePage || '/')}</p>
      </div>
    </div>
  `;

  const htmlAutoReply = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #D4A62A;border-radius:10px;overflow:hidden;background:#FBF5F0">
      <div style="background:#240710;color:#F2D675;padding:20px 24px;border-bottom:2px solid #D4A62A">
        <h2 style="margin:0;font-size:18px">Thank you for contacting ${esc(companyName)}</h2>
        <p style="margin:4px 0 0;font-size:12px;color:#F6E6A6">Reference: ${ref}</p>
      </div>
      <div style="padding:24px;background:#ffffff;color:#2A171B;line-height:1.6;font-size:14px">
        <p>Dear ${esc(lead.name)},</p>
        <p>We have received your ${isProduct ? `quote request for <strong>${esc(lead.product)}</strong>` : 'inquiry'} (Reference: <strong>${ref}</strong>). Our textile trade desk in ${esc(env.company.city)} will review your requirement and reply within 24 business hours.</p>
        ${
          lead.requestSample
            ? `<p>We have noted your <strong>sample / shade card request</strong> and will confirm dispatch details shortly.</p>`
            : ''
        }
        <p>For urgent bulk requirements, reach us directly at <strong>${esc(env.company.phone)}</strong>.</p>
        <p style="margin-top:24px">Warm regards,<br/><strong>${esc(companyName)}</strong><br/>${esc(env.company.address)}</p>
      </div>
    </div>
  `;

  try {
    await Promise.all([
      mailer.sendMail({
        from: `"${companyName} Web Desk" <${env.smtp.user}>`,
        to: env.smtp.toEmail,
        replyTo: lead.email,
        subject,
        html: htmlToTeam,
      }),
      mailer.sendMail({
        from: `"${companyName}" <${env.smtp.user}>`,
        to: lead.email,
        subject: `Inquiry Received (${lead.referenceNumber || ''}) — ${companyName}`,
        html: htmlAutoReply,
      }),
    ]);
    return { sent: true };
  } catch (err) {
    console.error('[Email] Failed to send:', err.message);
    return { sent: false, reason: err.message };
  }
}
