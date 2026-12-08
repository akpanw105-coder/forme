export const WHATSAPP_PLACEHOLDER = "1XXXXXXXXXX";

export const siteConfig = {
  name: "FORME Barbershop",
  description: "Modern barbershop in Los Angeles, California.",
  location: "Los Angeles, California",
  logo: {
    src: "/images/forme-logo.svg",
    alt: "FORME Barbershop logo",
  },
  // Configure NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local (digits only, with country code, e.g. 13105550199)
  // or replace WHATSAPP_PLACEHOLDER below before deploying.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? WHATSAPP_PLACEHOLDER,
} as const;

export function isWhatsAppConfigured(phoneNumber: string): boolean {
  const digits = phoneNumber.replace(/\D/g, "");
  return digits.length >= 10 && phoneNumber !== WHATSAPP_PLACEHOLDER;
}
