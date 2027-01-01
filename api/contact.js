import nodemailer from 'nodemailer'
import { CONTACT_LIMITS, escapeHtml, validateContactForm } from '../src/utils/validation.js'

// Best-effort per-IP rate limiting for warm serverless instances
const RATE_WINDOW_MS = 60 * 60 * 1000 // 1 hour
const RATE_MAX_REQUESTS = 5
const ipBuckets = new Map()

function isRateLimited(ip) {
  const now = Date.now()
  const entry = ipBuckets.get(ip)
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    ipBuckets.set(ip, { windowStart: now, count: 1 })
    return false
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true
  }
  entry.count += 1
  return false
}

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return request.headers.get('x-real-ip') || 'unknown'
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function buildEmailHtml({ name, email, subject, message }) {
  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:32px 16px;background:#0f0f0e;font-family:'Segoe UI',system-ui,sans-serif;color:#f4f1ea">
  <div style="max-width:560px;margin:0 auto;background:#1b1a18;border:1px solid rgba(244,241,234,0.14);padding:32px">
    <p style="margin:0 0 4px;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#d4552b">Portfolio Contact</p>
    <h1 style="margin:0 0 24px;font-size:24px;font-weight:600;color:#f4f1ea">New message from ${escapeHtml(name)}</h1>
    <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a6a095">From</p>
    <p style="margin:0 0 20px;font-size:15px;color:#f4f1ea">${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
    <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a6a095">Subject</p>
    <p style="margin:0 0 20px;font-size:15px;color:#f4f1ea">${escapeHtml(subject)}</p>
    <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a6a095">Message</p>
    <div style="background:#0f0f0e;border:1px solid rgba(244,241,234,0.14);padding:16px;font-size:14px;line-height:1.6;white-space:pre-wrap;color:#f4f1ea">${escapeHtml(message)}</div>
    <p style="margin:24px 0 0;font-size:11px;color:#a6a095">Sent via personal-portfolio-seven-ochre-10.vercel.app · ${new Date().toUTCString()}</p>
  </div>
</body>
</html>`
}

export async function POST(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return json({ success: false, message: 'Invalid request body.' }, 400)
  }

  // Honeypot spam protection — reject quietly without sending mail
  if (body?.website && String(body.website).trim().length > 0) {
    return json({ success: false, message: 'Submission rejected.' }, 400)
  }

  // Timing-based bot check when provided by the client form
  if (typeof body?.formLoadedAt === 'number') {
    const elapsed = Date.now() - body.formLoadedAt
    if (elapsed >= 0 && elapsed < CONTACT_LIMITS.minSubmitMs) {
      return json({ success: false, message: 'Please wait a moment before submitting.' }, 429)
    }
  }

  const clientIp = getClientIp(request)
  if (clientIp !== 'unknown' && isRateLimited(clientIp)) {
    return json(
      { success: false, message: 'Too many messages sent. Please wait an hour and try again.' },
      429
    )
  }

  const { valid, errors, sanitized } = validateContactForm(body)
  if (!valid) {
    const firstField = Object.keys(errors)[0]
    return json({ success: false, message: errors[firstField], field: firstField }, 422)
  }

  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS

  if (!smtpUser || !smtpPass) {
    return json(
      {
        success: false,
        message: 'Email service is not configured yet (missing SMTP credentials). Please email me directly.',
      },
      503
    )
  }

  const port = Number(process.env.SMTP_PORT) || 587
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpUser}>`,
      to: process.env.CONTACT_EMAIL || smtpUser,
      replyTo: sanitized.email,
      subject: `[Portfolio] ${sanitized.subject}`,
      text: `From: ${sanitized.name} <${sanitized.email}>\n\n${sanitized.message}`,
      html: buildEmailHtml(sanitized),
    })

    return json({ success: true, message: 'Your message was sent successfully.' }, 200)
  } catch (err) {
    console.error('[Contact API] Failed to send email:', err?.message)
    return json(
      { success: false, message: 'Failed to send your message right now. Please email me directly.' },
      500
    )
  }
}
