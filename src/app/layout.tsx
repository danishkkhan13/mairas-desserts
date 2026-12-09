import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Maira's Desserts & Chocolates | A Little Sweetness, A Lot of Love",
  description:
    "Handcrafted artisanal Belgian chocolates, fudgy brownies, bespoke celebration cakes, and pink-ribbon gift hampers. Send an enquiry via email or WhatsApp.",
  icons: {
    icon: "/images/mairas-logo.jpg",
    apple: "/images/mairas-logo.jpg",
  },
  openGraph: {
    title: "Maira's Desserts & Chocolates",
    description: "A Little Sweetness, A Lot of Love — Handcrafted Desserts, Chocolates & Custom Gift Hampers.",
    images: ["/images/mairas-logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFF9FA] text-[#231416] selection:bg-[#F9D5DF] selection:text-[#231416]">
        {children}
      </body>
    </html>
  );
}
