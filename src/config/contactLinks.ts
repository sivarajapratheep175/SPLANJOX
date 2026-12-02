export const OFFICIAL_EMAIL = 'sivarajapratheep175@gmail.com';
export const OFFICIAL_WEBSITE = 'https://splanjox.vercel.app/';

export function getWhatsappUrl(): string | null {
  const raw = import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined;
  if (!raw) return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 8) return null;
  const prefill = encodeURIComponent(
    "Hello SPLANJOX, I'd like to discuss a project."
  );
  return `https://wa.me/${digits}?text=${prefill}`;
}

export function getLinkedinUrl(): string | null {
  const raw = (import.meta.env.VITE_LINKEDIN_URL as string | undefined)?.trim();
  if (!raw) return null;
  if (!/^https:\/\/(www\.)?linkedin\.com\//i.test(raw)) return null;
  return raw;
}
