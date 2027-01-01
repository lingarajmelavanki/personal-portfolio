export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  subjectMin: 3,
  subjectMax: 120,
  messageMin: 10,
  messageMax: 2000,
  minSubmitMs: 1800,
}

export function stripHeaderBreaks(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim()
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Shared validation for both client Contact form and serverless API tests.
 * Returns { valid, errors, sanitized }.
 */
export function validateContactForm(input = {}) {
  const sanitized = {
    name: stripHeaderBreaks(input.name),
    email: String(input.email ?? '').trim(),
    subject: stripHeaderBreaks(input.subject),
    message: String(input.message ?? '').trim(),
  }

  const errors = {}

  if (sanitized.name.length < CONTACT_LIMITS.nameMin) {
    errors.name = 'Enter your name (min 2 characters).'
  } else if (sanitized.name.length > CONTACT_LIMITS.nameMax) {
    errors.name = `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`
  }

  if (!EMAIL_REGEX.test(sanitized.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (sanitized.subject.length < CONTACT_LIMITS.subjectMin) {
    errors.subject = 'Add a short subject (min 3 characters).'
  } else if (sanitized.subject.length > CONTACT_LIMITS.subjectMax) {
    errors.subject = `Subject must be ${CONTACT_LIMITS.subjectMax} characters or fewer.`
  }

  if (sanitized.message.length < CONTACT_LIMITS.messageMin) {
    errors.message = 'Write at least 10 characters.'
  } else if (sanitized.message.length > CONTACT_LIMITS.messageMax) {
    errors.message = `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  }
}

export function isValidHttpUrl(url) {
  if (!url) return false
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}
