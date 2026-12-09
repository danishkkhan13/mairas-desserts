export const BRAND = {
  name: "Maira's",
  subtitle: "Desserts & Chocolates",
  tagline: "A Little Sweetness, A Lot of Love",
  email: "danishkkhan13@gmail.com",
  phones: [
    {
      label: "Primary Order Desk",
      display: "+91 93248 59263",
      raw: "9324859263",
      whatsapp: "919324859263",
    },
    {
      label: "Alternate Order Desk",
      display: "+91 81085 27593",
      raw: "8108527593",
      whatsapp: "918108527593",
    },
  ],
} as const;

export function buildWhatsAppUrl(phoneWithCountryCode: string, message: string): string {
  return `https://wa.me/${phoneWithCountryCode}?text=${encodeURIComponent(message)}`;
}
