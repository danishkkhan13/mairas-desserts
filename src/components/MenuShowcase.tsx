"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from "@/data/menu";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

interface MenuShowcaseProps {
  onSelectProduct: (itemName: string) => void;
}

export function MenuShowcase({ onSelectProduct }: MenuShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");

  const filteredItems =
    activeCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="creations" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DBE1] bg-[#FDF0F3] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#C95879]">
            <Sparkles className="h-3.5 w-3.5" />
            Freshly Crafted Menu &amp; Prices
          </span>
          <h2 className="font-serif-display mt-4 text-3xl font-semibold tracking-tight text-[#231416] sm:text-5xl">
            Signature Creations
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C383B] sm:text-base">
            Handcrafted in small batches with pure love—from creamy Chocolate Bowls to crispy Kunafa
            treats and Fruit &amp; Nuts Bites. Pick your favourite to order via form or WhatsApp.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10">
          {MENU_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:px-5 sm:text-sm ${
                  isActive
                    ? "bg-[#231416] text-white shadow-sm"
                    : "border border-[#F2DBE1] bg-white text-[#4D3034] hover:border-[#F1A7BA] hover:bg-[#FDF0F3]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {filteredItems.map((item) => {
            const itemLabel = `${item.name} (${item.price})`;
            const whatsappHref = buildWhatsAppUrl(
              BRAND.phones[0].whatsapp,
              `Hi Maira's Desserts & Chocolates! I'd like to order "${item.name}" (${item.price} — ${item.packInfo}). Please confirm availability.`
            );

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#F2DBE1] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F1A7BA] hover:shadow-lg sm:flex-row"
              >
                <div className="relative h-56 w-full shrink-0 overflow-hidden bg-[#FDF0F3] sm:h-auto sm:w-48 md:w-52">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.badge && (
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#C95879] shadow-sm backdrop-blur-xs">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[11px] font-semibold tracking-wider text-[#C95879] uppercase">
                        {item.category}
                      </p>
                      <span className="shrink-0 rounded-full bg-[#FDF0F3] px-3 py-0.5 text-sm font-bold text-[#231416] ring-1 ring-[#F2DBE1]">
                        {item.price}
                      </span>
                    </div>
                    <h3 className="font-serif-display mt-1 text-2xl font-semibold text-[#231416]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C383B]">
                      {item.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#FDF0F3] px-2.5 py-0.5 text-[11px] font-medium text-[#4D3034]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[#F2DBE1]/80 pt-4">
                    <p className="mb-3 text-xs font-medium text-[#7A5C60]">{item.packInfo}</p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(itemLabel)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#231416] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#C95879]"
                      >
                        Enquire for This
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#25D366]/35 bg-[#25D366]/10 px-3.5 py-2 text-xs font-semibold text-[#137A3A] transition hover:bg-[#25D366]/20"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
