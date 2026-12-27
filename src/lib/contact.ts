export type ContactSubmission = {
  name: string;
  email: string;
  message: string;
  recaptchaToken: string;
};

type ContactValidation =
  | { valid: true; data: ContactSubmission }
  | { valid: false; message: string };

const htmlEntities: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function validateContactSubmission(payload: unknown): ContactValidation {
  if (typeof payload !== 'object' || payload === null) {
    return { valid: false, message: 'Invalid contact form submission.' };
  }

  const fields = payload as Record<string, unknown>;
  const { name, email, message, recaptchaToken } = fields;

  if (typeof recaptchaToken !== 'string' || !recaptchaToken.trim()) {
    return { valid: false, message: 'reCAPTCHA token is missing.' };
  }

  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
    return { valid: false, message: 'Missing required fields.' };
  }

  const normalizedName = name.trim().replace(/\s+/g, ' ');
  const normalizedEmail = email.trim();
  const normalizedMessage = message.trim();
  const token = recaptchaToken.trim();

  if (!normalizedName || !normalizedEmail || !normalizedMessage) {
    return { valid: false, message: 'Missing required fields.' };
  }

  if (normalizedName.length > 120 || normalizedEmail.length > 254 || normalizedMessage.length > 5000 || token.length > 4096) {
    return { valid: false, message: 'One or more fields exceed the allowed length.' };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return { valid: false, message: 'Please enter a valid email address.' };
  }

  return {
    valid: true,
    data: {
      name: normalizedName,
      email: normalizedEmail,
      message: normalizedMessage,
      recaptchaToken: token,
    },
  };
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => htmlEntities[character]);
}
