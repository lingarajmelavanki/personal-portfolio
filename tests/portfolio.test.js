import test from 'node:test'
import assert from 'node:assert/strict'
import {
  escapeHtml,
  isValidHttpUrl,
  stripHeaderBreaks,
  validateContactForm,
} from '../src/utils/validation.js'
import { personalInfo, projects, timeline, stackGroups } from '../src/data/portfolio.js'
import { POST } from '../api/contact.js'

test('validateContactForm accepts valid input and strips header line breaks', () => {
  const result = validateContactForm({
    name: '  Asha\r\nRao  ',
    email: ' asha@example.com ',
    subject: 'Internship\nOpportunity',
    message: 'Hello Lingaraj, we would like to schedule a conversation.',
  })
  assert.equal(result.valid, true)
  assert.deepEqual(result.errors, {})
  assert.equal(result.sanitized.name, 'Asha Rao')
  assert.equal(result.sanitized.subject, 'Internship Opportunity')
  assert.equal(result.sanitized.email, 'asha@example.com')
})

test('validateContactForm rejects invalid fields', () => {
  const result = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  })
  assert.equal(result.valid, false)
  assert.ok(result.errors.name)
  assert.ok(result.errors.email)
  assert.ok(result.errors.subject)
  assert.ok(result.errors.message)
})

test('escapeHtml encodes all HTML special characters', () => {
  assert.equal(
    escapeHtml(`<script>"alert('x&y')"</script>`),
    '&lt;script&gt;&quot;alert(&#39;x&amp;y&#39;)&quot;&lt;/script&gt;'
  )
})

test('stripHeaderBreaks collapses CR/LF into single spaces', () => {
  assert.equal(stripHeaderBreaks('Hello\r\nBcc: evil@x.com'), 'Hello Bcc: evil@x.com')
})

test('portfolio data contains verified fields and valid URLs', () => {
  assert.equal(personalInfo.cgpa, '7.79')
  assert.equal(personalInfo.batch, '2024–2028')
  assert.equal(isValidHttpUrl(personalInfo.github), true)
  assert.equal(isValidHttpUrl(personalInfo.linkedin), true)
  assert.ok(projects.length >= 3)

  const ids = new Set()
  for (const project of projects) {
    assert.equal(ids.has(project.id), false, `Duplicate project id: ${project.id}`)
    ids.add(project.id)
    assert.equal(isValidHttpUrl(project.github), true, `Invalid repo URL for ${project.id}`)
    if (project.demo) assert.equal(isValidHttpUrl(project.demo), true)
    assert.ok(project.problem.length > 20)
    assert.ok(project.solution.length > 20)
    assert.ok(project.architecture.nodes.length >= 3)
  }

  assert.ok(timeline.length >= 4)
  assert.ok(stackGroups.some((g) => g.items.includes('Java')))
})

test('POST /api/contact rejects honeypot spam submissions', async () => {
  const req = new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.10' },
    body: JSON.stringify({
      name: 'Bot',
      email: 'bot@example.com',
      subject: 'Spam offer',
      message: 'Buy something right now!',
      website: 'https://spam.example',
    }),
  })
  const res = await POST(req)
  assert.equal(res.status, 400)
})

test('POST /api/contact rejects instant bot-speed submissions', async () => {
  const req = new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.11' },
    body: JSON.stringify({
      name: 'Fast Bot',
      email: 'fast@example.com',
      subject: 'Instant submit',
      message: 'Submitted in 50 milliseconds flat.',
      formLoadedAt: Date.now() - 50,
    }),
  })
  const res = await POST(req)
  assert.equal(res.status, 429)
})

test('POST /api/contact returns 422 for invalid payload and 503 when SMTP is unset', async () => {
  const prevUser = process.env.SMTP_USER
  const prevPass = process.env.SMTP_PASS
  delete process.env.SMTP_USER
  delete process.env.SMTP_PASS

  try {
    const badReq = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.12' },
      body: JSON.stringify({
        name: 'A',
        email: 'bad',
        subject: 'Hi',
        message: 'short',
        formLoadedAt: Date.now() - 5000,
      }),
    })
    assert.equal((await POST(badReq)).status, 422)

    const validReq = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.13' },
      body: JSON.stringify({
        name: 'Lingaraj Test',
        email: 'test@example.com',
        subject: 'Internship Inquiry',
        message: 'Valid test message from automated Node test runner.',
        formLoadedAt: Date.now() - 5000,
      }),
    })
    assert.equal((await POST(validReq)).status, 503)
  } finally {
    if (prevUser !== undefined) process.env.SMTP_USER = prevUser
    if (prevPass !== undefined) process.env.SMTP_PASS = prevPass
  }
})
