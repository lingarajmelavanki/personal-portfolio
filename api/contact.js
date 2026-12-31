import nodemailer from 'nodemailer'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function stripHeaderBreaks(value) {
  return String(value).replace(/[\r\n]+/g, ' ').trim()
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
    <p style="margin:24px 0 0;font-size:11px;color:#a6a095">Sent via lingaraj.dev · ${new Date().toUTCString()}</p>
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

  const name = stripHeaderBreaks(body?.name ?? '')
  const email = String(body?.email ?? '').trim()
  const subject = stripHeaderBreaks(body?.subject ?? '')
  const message = String(body?.message ?? '').trim()

  if (name.length < 2 || name.length > 80) {
    return json({ success: false, message: 'Name must be 2–80 characters.', field: 'name' }, 422)
  }
  if (!EMAIL_REGEX.test(email)) {
    return json({ success: false, message: 'Enter a valid email address.', field: 'email' }, 422)
  }
  if (subject.length < 3 || subject.length > 120) {
    return json({ success: false, message: 'Subject must be 3–120 characters.', field: 'subject' }, 422)
  }
  if (message.length < 10 || message.length > 2000) {
    return json({ success: false, message: 'Message must be 10–2000 characters.', field: 'message' }, 422)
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
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: buildEmailHtml({ name, email, subject, message }),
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
