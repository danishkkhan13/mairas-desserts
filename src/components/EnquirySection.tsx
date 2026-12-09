"use client";

import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Heart,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

interface EnquirySectionProps {
  selectedProduct: string;
  onProductChange: (value: string) => void;
}

const OCCASION_OPTIONS = [
  "Chocolate Bowls (Classic / KitKat / Oreo)",
  "Kunafa Bar / Pani Puri Kunafa",
  "Fruit & Nuts Bites",
  "Custom Gift Hamper",
  "Custom Celebration Cake",
  "Wedding / Bulk Event Order",
  "General Enquiry",
];

export function EnquirySection({ selectedProduct, onProductChange }: EnquirySectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [occasion, setOccasion] = useState(OCCASION_OPTIONS[0]);
  const [quantity, setQuantity] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  function formatWhatsAppMessage(): string {
    const lines = [
      `Hello Maira's Desserts & Chocolates! 🎀🍫`,
      `I would like to make an enquiry:`,
      ``,
      `• Name: ${name.trim() || "Not provided"}`,
      `• Phone: ${phone.trim() || "Not provided"}`,
      email.trim() ? `• Email: ${email.trim()}` : null,
      `• Enquiry Type: ${occasion}`,
      `• Item / Flavour: ${selectedProduct.trim() || "Assorted Desserts & Chocolates"}`,
      quantity.trim() ? `• Quantity / Box Size: ${quantity.trim()}` : null,
      eventDate.trim() ? `• Preferred Date: ${eventDate.trim()}` : null,
      `• Message: ${message.trim() || "Please share pricing, flavours, and availability."}`,
    ].filter(Boolean);

    return lines.join("\n");
  }

  function handleOpenWhatsApp(whatsappNumber: string) {
    const url = buildWhatsAppUrl(whatsappNumber, formatWhatsAppMessage());
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function handleCopy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setErrorMessage("Please enter your name, phone number, and enquiry details.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          occasion,
          item: selectedProduct,
          quantity,
          eventDate,
          message,
        }),
      });

      const data = (await response.json()) as { error?: string; message?: string };
      if (!response.ok) {
        setErrorMessage(
          data.error || "Could not send email right now. You can send directly on WhatsApp below."
        );
      } else {
        setSuccessMessage(
          data.message ||
            "Thank you! Your enquiry has been emailed to us. You can also send a copy directly on WhatsApp below."
        );
      }
    } catch {
      setErrorMessage("Network error while sending email. Please use WhatsApp below for instant help.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="enquiry"
      className="relative border-t border-[#F2DBE1] bg-gradient-to-b from-[#FDF0F3]/75 to-[#FFF9FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DBE1] bg-white px-3.5 py-1 text-xs font-semibold text-[#C95879] shadow-2xs">
            <Heart className="h-3.5 w-3.5 fill-[#F1A7BA] text-[#C95879]" />
            Orders &amp; Custom Enquiries
          </span>
          <h2 className="font-serif-display mt-4 text-3xl font-semibold tracking-tight text-[#231416] sm:text-5xl">
            Enquire via Contact Form or WhatsApp
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C383B] sm:text-base">
            Send your order details directly to{" "}
            <span className="font-semibold text-[#231416]">{BRAND.email}</span> or connect
            instantly on WhatsApp with either of our order desks.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Form Card */}
          <div className="rounded-3xl border border-[#F2DBE1] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-[#4D3034]">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ayesha Shaikh"
                    className="mt-1.5 w-full rounded-xl border border-[#F2DBE1] bg-[#FFF9FA] px-4 py-2.5 text-sm text-[#231416] outline-hidden transition focus:border-[#C95879] focus:bg-white focus:ring-2 focus:ring-[#F9D5DF]"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-[#4D3034]">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="mt-1.5 w-full rounded-xl border border-[#F2DBE1] bg-[#FFF9FA] px-4 py-2.5 text-sm text-[#231416] outline-hidden transition focus:border-[#C95879] focus:bg-white focus:ring-2 focus:ring-[#F9D5DF]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-[#4D3034]">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#F2DBE1] bg-[#FFF9FA] px-4 py-2.5 text-sm text-[#231416] outline-hidden transition focus:border-[#C95879] focus:bg-white focus:ring-2 focus:ring-[#F9D5DF]"
                  />
                </div>
                <div>
                  <label htmlFor="occasion" className="block text-xs font-semibold text-[#4D3034]">
                    Enquiry Type
                  </label>
                  <select
                    id="occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#F2DBE1] bg-[#FFF9FA] px-4 py-2.5 text-sm text-[#231416] outline-hidden transition focus:border-[#C95879] focus:bg-white focus:ring-2 focus:ring-[#F9D5DF]"
                  >
                    {OCCASION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <label htmlFor="item" className="block text-xs font-semibold text-[#4D3034]">
                    Item / Flavour
                  </label>
                  <input
                    id="item"
                    type="text"
                    value={selectedProduct}
                    onChange={(e) => onProductChange(e.target.value)}
                    placeholder="Truffles, Brownies, Cake..."
                    className="mt-1.5 w-full rounded-xl border border-[#F2DBE1] bg-[#FFF9FA] px-4 py-2.5 text-sm text-[#231416] outline-hidden transition focus:border-[#C95879] focus:bg-white focus:ring-2 focus:ring-[#F9D5DF]"
                  />
                </div>
                <div>
                  <label htmlFor="quantity" className="block text-xs font-semibold text-[#4D3034]">
                    Quantity / Box Size
                  </label>
                  <input
                    id="quantity"
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 2 boxes / 1 kg"
                    className="mt-1.5 w-full rounded-xl border border-[#F2DBE1] bg-[#FFF9FA] px-4 py-2.5 text-sm text-[#231416] outline-hidden transition focus:border-[#C95879] focus:bg-white focus:ring-2 focus:ring-[#F9D5DF]"
                  />
                </div>
                <div>
                  <label htmlFor="eventDate" className="block text-xs font-semibold text-[#4D3034]">
                    Preferred Date
                  </label>
                  <input
                    id="eventDate"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#F2DBE1] bg-[#FFF9FA] px-4 py-2.5 text-sm text-[#231416] outline-hidden transition focus:border-[#C95879] focus:bg-white focus:ring-2 focus:ring-[#F9D5DF]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-[#4D3034]">
                  Customisation &amp; Delivery Details *
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your preferred flavours, eggless preference, ribbon/gift note, or delivery location..."
                  className="mt-1.5 w-full rounded-xl border border-[#F2DBE1] bg-[#FFF9FA] px-4 py-3 text-sm text-[#231416] outline-hidden transition focus:border-[#C95879] focus:bg-white focus:ring-2 focus:ring-[#F9D5DF]"
                />
              </div>

              {errorMessage && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                  {errorMessage}
                </div>
              )}

              {successMessage && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="text-sm font-semibold">{successMessage}</p>
                      <p className="mt-1 text-xs text-emerald-800">
                        Want an even faster response? Forward these same details on WhatsApp:
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {BRAND.phones.map((p) => (
                          <button
                            key={p.raw}
                            type="button"
                            onClick={() => handleOpenWhatsApp(p.whatsapp)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#1FB857]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp {p.display}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#231416] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C95879] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Email Enquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Email Enquiry
                    </>
                  )}
                </button>

                <div className="relative flex items-center py-1">
                  <div className="grow border-t border-[#F2DBE1]" />
                  <span className="mx-3 shrink-0 text-[11px] font-semibold tracking-wider text-[#7A5C60] uppercase">
                    Or Send Form Directly on WhatsApp
                  </span>
                  <div className="grow border-t border-[#F2DBE1]" />
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {BRAND.phones.map((p) => (
                    <button
                      key={p.raw}
                      type="button"
                      onClick={() => handleOpenWhatsApp(p.whatsapp)}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2.5 text-xs font-semibold text-[#137A3A] transition hover:bg-[#25D366]/20"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp {p.display}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          </div>

          {/* Direct Contact Desk Card */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#F2DBE1] bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-4 border-b border-[#F2DBE1] pb-5">
                <img
                  src="/images/mairas-logo.jpg"
                  alt="Maira's Logo"
                  className="h-16 w-16 rounded-full border-2 border-[#F1A7BA] object-cover shadow-xs"
                />
                <div>
                  <h3 className="font-script-brand text-3xl text-[#231416]">{BRAND.name}</h3>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#7A5C60] uppercase">
                    {BRAND.subtitle}
                  </p>
                  <p className="mt-0.5 text-xs italic text-[#C95879]">{BRAND.tagline}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {/* Email Box */}
                <div className="rounded-2xl border border-[#F2DBE1] bg-[#FFF9FA] p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#7A5C60] uppercase">
                      <Mail className="h-3.5 w-3.5 text-[#C95879]" />
                      Email Enquiries
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(BRAND.email, "email")}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C95879] hover:underline"
                    >
                      {copiedField === "email" ? (
                        <>
                          <Check className="h-3 w-3" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="mt-1.5 block text-base font-semibold text-[#231416] hover:text-[#C95879]"
                  >
                    {BRAND.email}
                  </a>
                </div>

                {/* Phone & WhatsApp Cards */}
                {BRAND.phones.map((p) => (
                  <div
                    key={p.raw}
                    className="rounded-2xl border border-[#F2DBE1] bg-[#FFF9FA] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#7A5C60] uppercase">
                        <Phone className="h-3.5 w-3.5 text-[#C95879]" />
                        {p.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(p.raw, p.raw)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C95879] hover:underline"
                      >
                        {copiedField === p.raw ? (
                          <>
                            <Check className="h-3 w-3" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    <p className="mt-1.5 text-base font-semibold text-[#231416]">{p.display}</p>
                    <div className="mt-3 flex gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          p.whatsapp,
                          "Hi Maira's Desserts & Chocolates! I'd like to enquire about an order."
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1FB857]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Chat on WhatsApp
                      </a>
                      <a
                        href={`tel:+${p.whatsapp}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F2DBE1] bg-white px-4 py-2 text-xs font-semibold text-[#231416] transition hover:border-[#C95879]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Call
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#F2DBE1] bg-[#FDF0F3] p-6">
              <h4 className="font-serif-display text-xl font-semibold text-[#231416]">
                Good to Know Before Ordering
              </h4>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4D3034]">
                <li>• Freshly handcrafted to order — please allow 24–48 hours for custom cakes &amp; hampers.</li>
                <li>• 100% eggless desserts, brownies &amp; cakes available on request.</li>
                <li>• Bulk &amp; wedding favour enquiries get custom ribbon colours &amp; personalised tags.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
