import {
  OFFICIAL_LINKEDIN_URL,
  OFFICIAL_PHONE_NUMBER,
} from './contactInfo';

export {
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_PHONE_NUMBER,
  OFFICIAL_WEBSITE,
} from './contactInfo';

export function getWhatsappUrl(): string | null {
  const raw =
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() ||
    OFFICIAL_PHONE_NUMBER;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 8) return null;
  const prefill = encodeURIComponent(
    "Hello SPLANJOX, I'd like to discuss a project."
  );
  return `https://wa.me/${digits}?text=${prefill}`;
}

export function getLinkedinUrl(): string | null {
  const raw =
    (import.meta.env.VITE_LINKEDIN_URL as string | undefined)?.trim() ||
    OFFICIAL_LINKEDIN_URL;
  if (!/^https:\/\/(www\.)?linkedin\.com\//i.test(raw)) return null;
  return raw;
}
