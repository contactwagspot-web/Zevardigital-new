import { ZEVAR_CONTACT } from '../data/zevarData';

export interface EnquiryFormPayload {
  name: string;
  phone: string;
  service: string;
  description: string;
}

export function buildWhatsappUrl(customMessage?: string): string {
  const message = (customMessage ?? ZEVAR_CONTACT.defaultWhatsappMessage).trim();
  return `${ZEVAR_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildEnquiryWhatsappMessage(payload: EnquiryFormPayload): string {
  const name = payload.name.trim();
  const phone = payload.phone.trim();
  const service = payload.service.trim();
  const description = payload.description.trim();

  return [
    `Hello ZEVAR, I’m interested in ${service}.`,
    `Name: ${name}`,
    `Phone / WhatsApp: ${phone}`,
    `Project details: ${description}`,
  ].join('\n');
}

export function validateEnquiryForm(payload: EnquiryFormPayload): string | null {
  if (!payload.name.trim()) {
    return 'Please enter your name or business name.';
  }
  const phoneDigits = payload.phone.replace(/[^\d+]/g, '');
  if (phoneDigits.length < 7) {
    return 'Please enter a valid phone or WhatsApp number.';
  }
  if (!payload.service.trim()) {
    return 'Please select a service.';
  }
  if (payload.description.trim().length < 6) {
    return 'Please share a short description of your project.';
  }
  return null;
}
