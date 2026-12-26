/**
 * Centralized official contact details and URL builders for TrustBridge Solutions.
 */

export const WHATSAPP_NUMBER_DIGITS = '94722999820';
export const WHATSAPP_DISPLAY = '+94 72 299 9820';
export const CONTACT_EMAIL = 'qatadah1715@gmail.com';
export const WHATSAPP_PREFILL_MESSAGE =
  "Hello TrustBridge Solutions! I'm interested in your website design services. I'd like to know more about your packages and pricing.";
export const EMAIL_SUBJECT = 'Website Design Enquiry - TrustBridge Solutions';

/**
 * Strips non-digit characters and falls back to the official WhatsApp number.
 */
function normalizeWhatsAppDigits(rawDigits?: string | null): string {
  const digits = (rawDigits ?? '').replace(/\D/g, '');
  return digits.length >= 7 ? digits : WHATSAPP_NUMBER_DIGITS;
}

/**
 * Formats a WhatsApp number for display, preserving the official spaced format.
 */
export function formatWhatsAppDisplay(raw?: string | null): string {
  const digits = normalizeWhatsAppDigits(raw);
  if (digits === WHATSAPP_NUMBER_DIGITS) {
    return WHATSAPP_DISPLAY;
  }
  return `+${digits}`;
}

/**
 * Builds a wa.me deep link with the pre-filled enquiry message.
 */
export function buildWhatsAppUrl(rawDigits?: string | null, customMessage?: string): string {
  const digits = normalizeWhatsAppDigits(rawDigits);
  const message = customMessage ?? WHATSAPP_PREFILL_MESSAGE;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a mailto link with recipient and default subject line.
 */
export function buildEmailUrl(email?: string | null, customSubject?: string): string {
  const cleanEmail = (email ?? '').trim() || CONTACT_EMAIL;
  const subject = customSubject ?? EMAIL_SUBJECT;
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject)}`;
}

/**
 * Builds a tel: link using the configured phone number or official fallback.
 */
export function buildTelUrl(phone?: string | null): string {
  const cleaned = (phone ?? '').replace(/[^\d+]/g, '');
  return `tel:${cleaned || `+${WHATSAPP_NUMBER_DIGITS}`}`;
}
