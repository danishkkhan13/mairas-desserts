"use client";

import { useState } from "react";
import { Mail, MessageCircle, X } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 rounded-3xl border border-[#F2DBE1] bg-white p-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#F2DBE1] pb-2.5">
            <div>
              <p className="text-xs font-bold text-[#231416]">Quick Order &amp; Enquiry</p>
              <p className="text-[11px] text-[#7A5C60]">Choose a WhatsApp desk or Email</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick chat"
              className="rounded-full p-1 text-[#7A5C60] hover:bg-[#FDF0F3]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {BRAND.phones.map((p) => (
              <a
                key={p.raw}
                href={buildWhatsAppUrl(
                  p.whatsapp,
                  "Hi Maira's Desserts & Chocolates! I'd like to enquire about your chocolates & desserts."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#25D366]/30 bg-[#25D366]/10 px-3.5 py-2.5 text-xs font-semibold text-[#137A3A] transition hover:bg-[#25D366]/20"
              >
                <span className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  {p.display}
                </span>
                <span className="text-[10px] uppercase">Chat</span>
              </a>
            ))}

            <a
              href="#enquiry"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-2xl border border-[#F2DBE1] bg-[#FDF0F3] px-3.5 py-2.5 text-xs font-semibold text-[#231416] transition hover:border-[#C95879]"
            >
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#C95879]" />
                Send Contact Form
              </span>
              <span className="text-[10px] text-[#C95879] uppercase">Email</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open WhatsApp & Enquiry Options"
        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#1FB857]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </button>
    </div>
  );
}
