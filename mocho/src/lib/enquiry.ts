import type { Content, EnquiryType } from '../i18n/content';
import { siteConfig } from '../config/site';

export interface EnquiryValues {
  name: string;
  phone: string;
  type: EnquiryType;
  products: { croissants: boolean; cupcakes: boolean };
  quantity: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<'name' | 'phone' | 'products' | 'message', string>>;

export const MESSAGE_LIMIT = 500;

export const emptyEnquiry: EnquiryValues = {
  name: '',
  phone: '',
  type: 'order',
  products: { croissants: true, cupcakes: false },
  quantity: '',
  message: '',
};

/** Normalises Arabic-Indic digits so "٠٧٩…" validates like "079…". */
export function normaliseDigits(value: string): string {
  return value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export function validateEnquiry(values: EnquiryValues, errors: Content['contact']['errors']): EnquiryErrors {
  const result: EnquiryErrors = {};
  if (values.name.trim().length < 2) result.name = errors.name;

  const digits = normaliseDigits(values.phone).replace(/[\s()-]/g, '');
  if (!/^\+?\d{8,15}$/.test(digits)) result.phone = errors.phone;

  if (!values.products.croissants && !values.products.cupcakes) result.products = errors.products;
  if (values.message.length > MESSAGE_LIMIT) result.message = errors.message;
  return result;
}

/** Human-readable summary used for WhatsApp, Instagram DM and copy-to-clipboard. */
export function formatEnquiry(values: EnquiryValues, t: Content['contact']): string {
  const products = (Object.keys(values.products) as (keyof EnquiryValues['products'])[])
    .filter((key) => values.products[key])
    .map((key) => t.form.productOptions[key])
    .join(', ');

  return [
    `${t.messageHeader}`,
    `${t.form.name}: ${values.name.trim()}`,
    `${t.form.phone}: ${values.phone.trim()}`,
    `${t.form.type}: ${t.form.types[values.type]}`,
    `${t.form.products}: ${products}`,
    values.quantity.trim() && `${t.form.quantity}: ${values.quantity.trim()}`,
    values.message.trim() && `${t.form.message}: ${values.message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function whatsappLink(text: string): string | null {
  const number = siteConfig.whatsappNumber.replace(/\D/g, '');
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : null;
}

/** Posts to the optional form backend. Resolves immediately when none is configured. */
export async function submitEnquiry(values: EnquiryValues, signal?: AbortSignal): Promise<void> {
  if (!siteConfig.formEndpoint) return;
  const response = await fetch(siteConfig.formEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
    signal,
  });
  if (!response.ok) throw new Error(`Form endpoint responded ${response.status}`);
}
