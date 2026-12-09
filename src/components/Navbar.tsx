"use client";

import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const quickWhatsApp = buildWhatsAppUrl(
    BRAND.phones[0].whatsapp,
    "Hi Maira's Desserts & Chocolates! I would like to enquire about placing an order."
  );

  const navLinks = [
    { href: "#creations", label: "Creations" },
    { href: "#gifting", label: "Gifting" },
    { href: "#craft", label: "Our Craft" },
    { href: "#enquiry", label: "Enquire" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#F2DBE1]/80 bg-[#FFF9FA]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-[#F1A7BA] bg-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/mairas-logo.jpg"
              alt="Maira's Desserts & Chocolates Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="font-script-brand block text-2xl text-[#231416] sm:text-[26px]">
              {BRAND.name}
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.22em] text-[#7A5C60] uppercase">
              {BRAND.subtitle}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4D3034] transition-colors hover:text-[#C95879]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={quickWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/35 bg-[#25D366]/10 px-4 py-2 text-xs font-semibold text-[#137A3A] transition hover:bg-[#25D366]/20"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
          <a
            href="#enquiry"
            className="inline-flex items-center justify-center rounded-full bg-[#231416] px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#C95879]"
          >
            Send Enquiry
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F2DBE1] bg-white text-[#231416] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#F2DBE1] bg-[#FFF9FA] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#4D3034] hover:bg-[#FDF0F3]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a
                href={quickWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3 py-2.5 text-xs font-semibold text-[#137A3A]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href="#enquiry"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#231416] px-3 py-2.5 text-xs font-semibold text-white"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
