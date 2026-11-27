/**
 * Business settings. Edit these values — nothing else in the codebase
 * needs to change when contact details change.
 */
export const siteConfig = {
  brand: 'Mocho Bakery',
  instagramHandle: 'mocho_bakery_jo',
  instagramUrl: 'https://www.instagram.com/mocho_bakery_jo/',
  /**
   * WhatsApp number in international format, digits only (e.g. "9627XXXXXXXX").
   * When empty, the WhatsApp button is hidden and enquiries go via Instagram.
   */
  whatsappNumber: '',
  /** Optional public phone number shown in the contact section. */
  phoneDisplay: '',
  /** Optional e-mail shown in the contact section. */
  email: '',
  /**
   * Optional form backend (Formspree, Getform, your own API…).
   * When set, enquiries are POSTed as JSON before the WhatsApp hand-off.
   */
  formEndpoint: '',
} as const;

export type SiteConfig = typeof siteConfig;
