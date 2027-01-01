import { VERIFIED_CONTACT, type Language, type ServiceId } from '../data/translations';

export interface QuoteFormData {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  servicePillar: ServiceId | '';
  details: string;
}

export type QuoteValidationErrors = Partial<Record<keyof QuoteFormData, string>>;

export interface QuoteSubmissionResult {
  ok: true;
  referenceId: string;
  submittedAt: string;
  payload: QuoteFormData & { language: Language };
  whatsappUrl: string;
}

export const FIELD_LIMITS = {
  fullName: 100,
  companyName: 120,
  phone: 24,
  email: 160,
  details: 2000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REQUEST_TIMEOUT_MS = 10_000;

/** Removes ASCII control characters while optionally preserving line breaks. */
function sanitizeText(value: string, maxLength: number, preserveNewlines = false): string {
  const pattern = preserveNewlines
    ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g
    : /[\u0000-\u001F\u007F]/g;
  return value.replace(pattern, '').trim().slice(0, maxLength);
}

/** Only allows same-origin relative API paths or HTTPS endpoints. */
function isSafeApiEndpoint(url: string): boolean {
  if (url.startsWith('/') && !url.startsWith('//')) {
    return true;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateQuoteForm(
  data: QuoteFormData,
  messages: {
    fullNameRequired: string;
    companyRequired: string;
    phoneRequired: string;
    phoneInvalid: string;
    emailRequired: string;
    emailInvalid: string;
    serviceRequired: string;
    detailsRequired: string;
  },
): QuoteValidationErrors {
  const errors: QuoteValidationErrors = {};

  const fullName = sanitizeText(data.fullName, FIELD_LIMITS.fullName);
  if (!fullName) {
    errors.fullName = messages.fullNameRequired;
  }

  const companyName = sanitizeText(data.companyName, FIELD_LIMITS.companyName);
  if (!companyName) {
    errors.companyName = messages.companyRequired;
  }

  const phone = sanitizeText(data.phone, FIELD_LIMITS.phone);
  const digits = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = messages.phoneRequired;
  } else if (digits.length < 7 || digits.length > 15) {
    errors.phone = messages.phoneInvalid;
  }

  const email = sanitizeText(data.email, FIELD_LIMITS.email);
  if (!email) {
    errors.email = messages.emailRequired;
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = messages.emailInvalid;
  }

  if (!data.servicePillar) {
    errors.servicePillar = messages.serviceRequired;
  }

  const details = sanitizeText(data.details, FIELD_LIMITS.details, true);
  if (details.length < 10) {
    errors.details = messages.detailsRequired;
  }

  return errors;
}

export function buildQuoteWhatsAppUrl(
  data: QuoteFormData,
  serviceTitle: string,
  lang: Language,
  referenceId?: string,
): string {
  const safeName = sanitizeText(data.fullName, FIELD_LIMITS.fullName);
  const safeCompany = sanitizeText(data.companyName, FIELD_LIMITS.companyName);
  const safePhone = sanitizeText(data.phone, FIELD_LIMITS.phone);
  const safeEmail = sanitizeText(data.email, FIELD_LIMITS.email);
  const safeService = sanitizeText(serviceTitle, 120);
  const safeDetails = sanitizeText(data.details, 1000, true);

  const lines =
    lang === 'ar'
      ? [
          'السلام عليكم فريق كرو تيكس (CROWTEKX)،',
          'أرغب في طلب عرض سعر رسمي للمؤسسات بالتفاصيل التالية:',
          referenceId ? `رقم المرجع: ${referenceId}` : '',
          `الاسم: ${safeName}`,
          `الشركة / المؤسسة: ${safeCompany}`,
          `الهاتف: ${safePhone}`,
          `البريد الإلكتروني: ${safeEmail}`,
          `الخدمة المطلوبة: ${safeService}`,
          `تفاصيل المشروع: ${safeDetails}`,
        ]
      : [
          'Hello CROWTEKX Team,',
          'I would like to request a B2B technical quote with the following details:',
          referenceId ? `Reference ID: ${referenceId}` : '',
          `Full Name: ${safeName}`,
          `Company: ${safeCompany}`,
          `Phone / WhatsApp: ${safePhone}`,
          `Business Email: ${safeEmail}`,
          `Service: ${safeService}`,
          `Project Details: ${safeDetails}`,
        ];

  const message = lines.filter(Boolean).join('\n');
  return `${VERIFIED_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

function generateReferenceId(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');

  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  const bytes = new Uint8Array(4);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
    for (const byte of bytes) {
      suffix += alphabet[byte % alphabet.length];
    }
  } else {
    for (let i = 0; i < 4; i += 1) {
      suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  }
  return `CTX-${y}${m}${d}-${suffix}`;
}

/**
 * Decoupled B2B quote submission service.
 * Structured so switching to a live Express + PostgreSQL endpoint
 * only requires setting VITE_QUOTES_API_URL (e.g. "/api/quotes" or an https:// URL).
 */
export async function submitQuoteRequest(
  data: QuoteFormData,
  serviceTitle: string,
  lang: Language,
): Promise<QuoteSubmissionResult> {
  const payload = {
    fullName: sanitizeText(data.fullName, FIELD_LIMITS.fullName),
    companyName: sanitizeText(data.companyName, FIELD_LIMITS.companyName),
    phone: sanitizeText(data.phone, FIELD_LIMITS.phone),
    email: sanitizeText(data.email, FIELD_LIMITS.email),
    servicePillar: data.servicePillar,
    details: sanitizeText(data.details, FIELD_LIMITS.details, true),
    language: lang,
  };

  const rawEndpoint = import.meta.env.VITE_QUOTES_API_URL as string | undefined;
  const apiEndpoint = rawEndpoint?.trim();

  if (apiEndpoint) {
    if (!isSafeApiEndpoint(apiEndpoint)) {
      throw new Error('Insecure or invalid quote API endpoint configuration.');
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Quote API returned status ${response.status}`);
      }

      const contentType = response.headers.get('content-type') ?? '';
      const body = contentType.includes('application/json')
        ? ((await response.json()) as { referenceId?: unknown; submittedAt?: unknown })
        : {};

      const referenceId =
        typeof body.referenceId === 'string' && /^[A-Z0-9-]{4,32}$/.test(body.referenceId)
          ? body.referenceId
          : generateReferenceId();
      const submittedAt =
        typeof body.submittedAt === 'string' ? body.submittedAt : new Date().toISOString();

      return {
        ok: true,
        referenceId,
        submittedAt,
        payload,
        whatsappUrl: buildQuoteWhatsAppUrl(payload, serviceTitle, lang, referenceId),
      };
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  // Client-side structured confirmation handler ready for future /api/quotes backend
  await new Promise((resolve) => setTimeout(resolve, 260));
  const referenceId = generateReferenceId();

  return {
    ok: true,
    referenceId,
    submittedAt: new Date().toISOString(),
    payload,
    whatsappUrl: buildQuoteWhatsAppUrl(payload, serviceTitle, lang, referenceId),
  };
}
