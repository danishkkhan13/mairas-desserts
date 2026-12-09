"use client";

import { useState } from "react";
import {
  ArrowRight,
  Award,
  Gift,
  Heart,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { Navbar } from "./Navbar";
import { MenuShowcase } from "./MenuShowcase";
import { EnquirySection } from "./EnquirySection";
import { FloatingWhatsApp } from "./FloatingWhatsApp";

const GIFTING_OCCASIONS = [
  {
    title: "Weddings & Nikah Favours",
    detail:
      "Bespoke monogrammed chocolate boxes & satin-ribbon hampers crafted to delight every guest.",
  },
  {
    title: "Birthdays & Baby Showers",
    detail:
      "Custom pastel drip cakes, cupcake boxes, and sweet dessert platters tailored to your theme.",
  },
  {
    title: "Festive & Corporate Gifting",
    detail:
      "Curated truffle & brownie assortments wrapped in Maira's signature keepsake boxes with personal notes.",
  },
];

const CRAFT_PILLARS = [
  {
    icon: Sparkles,
    title: "Pure Couverture & Real Butter",
    description:
      "No compound shortcuts—only rich Belgian chocolate, slow-roasted nuts, and fresh dairy cream.",
  },
  {
    icon: Heart,
    title: "100% Eggless Options",
    description:
      "Every truffle, fudge brownie, and celebration cake can be crafted completely eggless without losing richness.",
  },
  {
    icon: Gift,
    title: "Signature Pink-Bow Packaging",
    description:
      "Hand-tied blush satin ribbons, keepsake boxes, and custom gift notes made to feel special on arrival.",
  },
  {
    icon: Award,
    title: "Freshly Made to Order",
    description:
      "Prepared in small batches exclusively after your enquiry so every bite arrives at peak freshness.",
  },
];

export function MairasLanding() {
  const [selectedProduct, setSelectedProduct] = useState("Classic Chocolate Bowl (₹160)");

  function handleSelectProduct(itemName: string) {
    setSelectedProduct(itemName);
    const enquiryEl = document.getElementById("enquiry");
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9FA] text-[#231416]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#F2DBE1] bg-gradient-to-b from-[#FDF0F3] via-[#FFF9FA] to-[#FFF9FA] py-12 sm:py-20 lg:py-24">
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#F9D5DF]/40 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#F9D5DF]/45 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F1A7BA]/60 bg-white px-4 py-1.5 text-xs font-semibold text-[#C95879] shadow-2xs">
                <Sparkles className="h-3.5 w-3.5" />
                Handcrafted Small-Batch Patisserie &amp; Chocolaterie
              </div>

              <h1 className="font-serif-display mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-[#231416] sm:text-6xl">
                A Little Sweetness,{" "}
                <span className="font-script-brand block pt-1 text-5xl font-normal text-[#C95879] sm:text-7xl">
                  A Lot of Love
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C383B] sm:text-lg">
                Welcome to <strong>Maira&apos;s Desserts &amp; Chocolates</strong>. From silky
                Belgian truffles and gooey fudge brownies to bespoke celebration cakes and
                pink-ribbon gift hampers—crafted fresh for every joyful moment.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-[#231416] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#C95879]"
                >
                  Send Order Enquiry
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    BRAND.phones[0].whatsapp,
                    "Hi Maira's Desserts & Chocolates! I'd love to see your menu and place an enquiry."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-white px-6 py-3.5 text-sm font-semibold text-[#137A3A] shadow-2xs transition hover:bg-[#25D366]/10"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#F2DBE1] pt-5 text-xs text-[#5C383B]">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-1.5 font-medium hover:text-[#C95879]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C95879]" />
                  {BRAND.email}
                </a>
                {BRAND.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:+${p.whatsapp}`}
                    className="inline-flex items-center gap-1.5 font-medium hover:text-[#C95879]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C95879]" />
                    {p.display}
                  </a>
                ))}
              </div>
            </div>

            {/* Hero Visual Showcase */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-lg">
                <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl">
                  <img
                    src="/images/hero-chocolates.jpg"
                    alt="Handcrafted Belgian chocolate truffles and pralines by Maira's Desserts & Chocolates"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                {/* Floating Brand Emblem */}
                <div className="animate-float-slow absolute -top-6 -right-3 h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-white shadow-xl sm:-top-8 sm:-right-6 sm:h-32 sm:w-32">
                  <img
                    src="/images/mairas-logo.jpg"
                    alt="Maira's Desserts & Chocolates emblem"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Floating Highlight Card */}
                <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-[#F2DBE1] bg-white/95 p-4 shadow-lg backdrop-blur-sm sm:left-6 sm:right-auto sm:max-w-xs">
                  <p className="text-[11px] font-bold tracking-wider text-[#C95879] uppercase">
                    Made Fresh to Order
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#231416]">
                    Custom Chocolates, Desserts &amp; Ribbon Hampers
                  </p>
                  <p className="mt-0.5 text-xs text-[#7A5C60]">
                    Quick response via Email &amp; WhatsApp
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Showcase */}
        <MenuShowcase onSelectProduct={handleSelectProduct} />

        {/* Curated Gifting Section */}
        <section
          id="gifting"
          className="border-y border-[#F2DBE1] bg-[#FDF0F3]/60 py-16 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border-2 border-white shadow-md">
                <img
                  src="/images/gift-hamper.jpg"
                  alt="Maira's blush pink ribbon chocolate gift hamper"
                  className="aspect-[3/4] h-full w-full object-cover"
                />
              </div>
              <div className="mt-8 overflow-hidden rounded-3xl border-2 border-white shadow-md">
                <img
                  src="/images/celebration-cakes.jpg"
                  alt="Bespoke pink buttercream cake and chocolate cupcakes"
                  className="aspect-[3/4] h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DBE1] bg-white px-3.5 py-1 text-xs font-semibold text-[#C95879]">
                <Gift className="h-3.5 w-3.5" />
                Curated Celebrations &amp; Hampers
              </span>
              <h2 className="font-serif-display mt-4 text-3xl font-semibold tracking-tight text-[#231416] sm:text-5xl">
                Wrapped in Blush Ribbons &amp; Sweet Memories
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C383B] sm:text-base">
                Whether you are planning an intimate celebration, gifting loved ones, or ordering
                custom favours in bulk, we curate every box around your taste and budget.
              </p>

              <div className="mt-7 space-y-4">
                {GIFTING_OCCASIONS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#F2DBE1] bg-white p-4 shadow-2xs"
                  >
                    <h3 className="font-serif-display text-xl font-semibold text-[#231416]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#5C383B]">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectProduct("Maira's Pink Ribbon Gift Hamper (Custom Quote)")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#231416] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#C95879] sm:text-sm"
                >
                  Plan Your Custom Hamper
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Our Craft Section */}
        <section id="craft" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DBE1] bg-[#FDF0F3] px-3.5 py-1 text-xs font-semibold text-[#C95879]">
                Why Maira&apos;s
              </span>
              <h2 className="font-serif-display mt-4 text-3xl font-semibold tracking-tight text-[#231416] sm:text-5xl">
                Crafted With Care in Every Detail
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CRAFT_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-3xl border border-[#F2DBE1] bg-white p-6 text-center shadow-2xs transition hover:-translate-y-1 hover:border-[#F1A7BA] hover:shadow-md"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDF0F3] text-[#C95879]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif-display mt-4 text-xl font-semibold text-[#231416]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C383B] sm:text-sm">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Dual-Channel Enquiry Section */}
        <EnquirySection
          selectedProduct={selectedProduct}
          onProductChange={setSelectedProduct}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-[#F2DBE1] bg-[#231416] py-12 text-[#FFF9FA]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3 md:items-center">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/mairas-logo.jpg"
                alt="Maira's Logo"
                className="h-14 w-14 rounded-full border-2 border-[#F1A7BA] object-cover"
              />
              <div>
                <p className="font-script-brand text-3xl text-[#FADADD]">{BRAND.name}</p>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#E6C7CE] uppercase">
                  {BRAND.subtitle}
                </p>
                <p className="mt-0.5 text-xs italic text-[#F1A7BA]">{BRAND.tagline}</p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-[#E6C7CE]">
              <p className="font-semibold tracking-wider text-white uppercase">Direct Enquiries</p>
              <p>
                Email:{" "}
                <a href={`mailto:${BRAND.email}`} className="text-[#FADADD] hover:underline">
                  {BRAND.email}
                </a>
              </p>
              <p>
                WhatsApp / Call:{" "}
                {BRAND.phones.map((p, idx) => (
                  <span key={p.raw}>
                    <a
                      href={buildWhatsAppUrl(p.whatsapp, "Hi Maira's Desserts & Chocolates!")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FADADD] hover:underline"
                    >
                      {p.display}
                    </a>
                    {idx === 0 ? " • " : ""}
                  </span>
                ))}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-[#E6C7CE] md:justify-end">
              <a href="#creations" className="hover:text-white">
                Creations
              </a>
              <a href="#gifting" className="hover:text-white">
                Gifting
              </a>
              <a href="#craft" className="hover:text-white">
                Our Craft
              </a>
              <a href="#enquiry" className="hover:text-white">
                Enquire
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-[#C7A6AE]">
            &copy; 2026 Maira&apos;s Desserts &amp; Chocolates. Handcrafted
            with love.
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
