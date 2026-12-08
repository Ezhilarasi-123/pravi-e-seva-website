import { BUSINESS_INFO } from '../data/siteData.js';

/**
 * Builds a prefilled WhatsApp enquiry URL for +919566465967.
 */
export function buildWhatsAppUrl(message) {
  const cleanMessage =
    message?.trim() ||
    'Hello Pravi E-Seva Center, I would like to know more about your E-Sevai training courses.';
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(cleanMessage)}`;
}

/**
 * Validates an Indian mobile number (10 digits starting with 6-9,
 * optionally prefixed with 0, 91, or +91).
 */
export function isValidIndianPhone(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  let subscriber = digits;

  if (digits.length === 12 && digits.startsWith('91')) {
    subscriber = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    subscriber = digits.slice(1);
  }

  return /^[6-9]\d{9}$/.test(subscriber);
}

/**
 * Returns the live deployed (or current local) base website URL without hardcoding a fake domain.
 */
export function getSiteUrl() {
  if (typeof window === 'undefined') return '';
  return `${window.location.origin}${window.location.pathname}`;
}

/**
 * Builds a shareable link pointing directly to a specific course card anchor.
 */
export function getCourseShareUrl(courseSlug) {
  if (typeof window === 'undefined') return '';
  const url = new URL(`${window.location.origin}${window.location.pathname}`);
  url.searchParams.set('course', courseSlug);
  url.hash = `course-${courseSlug}`;
  return url.toString();
}

/**
 * Copies text to clipboard using Clipboard API with a DOM fallback.
 */
export async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  const success = document.execCommand('copy');
  document.body.removeChild(textarea);
  if (!success) {
    throw new Error('Copy command failed');
  }
  return true;
}

/**
 * Attempts native Web Share API and falls back to copying the URL.
 * Returns 'shared' | 'copied' | 'cancelled' | 'error'.
 */
export async function shareOrCopy({ title, text, url, forceCopy = false }) {
  if (!forceCopy && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch (error) {
      if (error && error.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard copy if share fails or is unsupported for this payload
    }
  }

  try {
    await copyTextToClipboard(url);
    return 'copied';
  } catch {
    return 'error';
  }
}
