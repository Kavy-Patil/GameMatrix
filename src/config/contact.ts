/**
 * Your public contact details, set in .env (see .env.example).
 * Anything left empty is simply not shown on the site.
 */
export interface ContactConfig {
  whatsapp: string;
  email: string;
  phone: string;
  businessHours: string;
}

const read = (value: string | undefined) => value?.trim() ?? '';

export const contactConfig: ContactConfig = {
  whatsapp: read(import.meta.env?.VITE_CONTACT_WHATSAPP),
  email: read(import.meta.env?.VITE_CONTACT_EMAIL),
  phone: read(import.meta.env?.VITE_CONTACT_PHONE),
  businessHours: read(import.meta.env?.VITE_BUSINESS_HOURS),
};

/** The details that are set, as links. */
export const contactLinks = [
  contactConfig.whatsapp && {
    label: 'WhatsApp',
    text: contactConfig.whatsapp,
    href: `https://wa.me/${contactConfig.whatsapp.replace(/\D/g, '')}`,
  },
  contactConfig.email && { label: 'Email', text: contactConfig.email, href: `mailto:${contactConfig.email}` },
  contactConfig.phone && { label: 'Phone', text: contactConfig.phone, href: `tel:${contactConfig.phone.replace(/[^\d+]/g, '')}` },
].filter((link): link is { label: string; text: string; href: string } => Boolean(link));
