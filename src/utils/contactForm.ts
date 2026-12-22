import { profile } from '../data/contact';

export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;
export type DeliveryResult = 'sent' | 'email-app';

export const EMPTY_CONTACT: ContactValues = { name: '', email: '', subject: '', message: '' };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE = 10;
const TIMEOUT_MS = 15000;

/** Optional form service that accepts a JSON POST. Without it, the visitor's email app is used. */
const ENDPOINT: string | undefined = import.meta.env.VITE_CONTACT_ENDPOINT;

export const validateField = (field: keyof ContactValues, value: string): string | undefined => {
  const text = value.trim();
  switch (field) {
    case 'name':
      return text ? undefined : 'Enter your name';
    case 'email':
      return EMAIL_PATTERN.test(text) ? undefined : 'Enter a full email address, like name@company.com';
    case 'subject':
      return text ? undefined : 'Enter a subject';
    case 'message':
      return text.length >= MIN_MESSAGE ? undefined : `Write at least ${MIN_MESSAGE} characters`;
  }
};

export const validateContact = (values: ContactValues): ContactErrors => {
  const errors: ContactErrors = {};
  (Object.keys(values) as (keyof ContactValues)[]).forEach((field) => {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  });
  return errors;
};

export const buildMailto = ({ name, email, subject, message }: ContactValues): string => {
  const body = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`.replace(/\r?\n/g, '\r\n');
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
};

/** Sends the message, or opens a ready-to-send draft. Throws when the form service fails. */
export const deliverContact = async (values: ContactValues): Promise<DeliveryResult> => {
  if (!ENDPOINT) {
    window.location.href = buildMailto(values);
    return 'email-app';
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(values),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Form service returned ${response.status}`);
    return 'sent';
  } finally {
    window.clearTimeout(timer);
  }
};
