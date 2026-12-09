export type MenuCategory =
  | "All"
  | "Artisanal Chocolates"
  | "Gourmet Desserts"
  | "Celebration Cakes"
  | "Gift Hampers";

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "All">;
  description: string;
  badge?: string;
  highlights: string[];
  image: string;
  packInfo: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "All",
  "Artisanal Chocolates",
  "Gourmet Desserts",
  "Celebration Cakes",
  "Gift Hampers",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "belgian-truffle-box",
    name: "Signature Belgian Truffle Assortment",
    category: "Artisanal Chocolates",
    description:
      "Velvety dark, milk, and strawberry-rose ganache truffles handcrafted in small batches and finished with cocoa dust & edible petals.",
    badge: "Bestseller",
    highlights: ["54% & 70% Couverture", "Eggless", "Box of 12 / 24"],
    image: "/images/hero-chocolates.jpg",
    packInfo: "Custom boxes of 9, 12 & 24 pieces",
  },
  {
    id: "hazelnut-praline-bonbons",
    name: "Roasted Hazelnut & Almond Pralines",
    category: "Artisanal Chocolates",
    description:
      "Crisp caramelised nuts folded into silky milk chocolate and sealed inside hand-tempered shells with a delicate crunch.",
    badge: "Chef's Pick",
    highlights: ["Slow-Roasted Nuts", "No Preservatives", "Gift Ready"],
    image: "/images/hero-chocolates.jpg",
    packInfo: "Assorted boxes & festive jars",
  },
  {
    id: "fudge-brownie-slab",
    name: "Triple Chocolate Fudge Brownies",
    category: "Gourmet Desserts",
    description:
      "Crackly-top, deeply fudgy brownies layered with melted Belgian chocolate chunks, Nutella swirl, or roasted walnuts.",
    badge: "Bestseller",
    highlights: ["Eggless Available", "Warm Ganache Drizzle", "Box of 6 / 12"],
    image: "/images/signature-desserts.jpg",
    packInfo: "Assorted boxes & party platters",
  },
  {
    id: "dessert-jars-tarts",
    name: "Gourmet Dessert Jars & Ganache Tarts",
    category: "Gourmet Desserts",
    description:
      "Indulgent Biscoff tiramisu, Belgian chocolate mousse, and berry cheesecake jars alongside crisp chocolate ganache tartlets.",
    highlights: ["Fresh Whipped Cream", "Individual Portions", "Party Trays"],
    image: "/images/signature-desserts.jpg",
    packInfo: "Minimum order of 6 jars / tarts",
  },
  {
    id: "blush-celebration-cake",
    name: "Bespoke Ribbon & Chocolate Drip Cakes",
    category: "Celebration Cakes",
    description:
      "Customised sponge & truffle celebration cakes finished in blush-pink buttercream, satin bows, chocolate curls, and personalised toppers.",
    badge: "Made to Order",
    highlights: ["100% Eggless Option", "Custom Flavours", "0.5 kg to 3+ kg"],
    image: "/images/celebration-cakes.jpg",
    packInfo: "Pre-order 48 hours in advance",
  },
  {
    id: "gourmet-cupcake-box",
    name: "Signature Frosted Cupcake Boxes",
    category: "Celebration Cakes",
    description:
      "Moist chocolate & vanilla bean cupcakes topped with rose-pink Swiss meringue swirls, truffle hearts, and gold-dusted pearls.",
    highlights: ["Box of 6 / 12", "Theme Customisable", "Freshly Baked"],
    image: "/images/celebration-cakes.jpg",
    packInfo: "Ideal for birthdays & baby showers",
  },
  {
    id: "mairas-pink-hamper",
    name: "Maira's Signature Pink Ribbon Hamper",
    category: "Gift Hampers",
    description:
      "Our signature keepsake box tied with a blush satin bow—filled with assorted truffles, fudge brownies, chocolate bars, and a personal note card.",
    badge: "Most Gifted",
    highlights: ["Custom Ribbon & Card", "Curated Assortment", "Pan-City Delivery"],
    image: "/images/gift-hamper.jpg",
    packInfo: "Classic, Luxe & Grand Hamper tiers",
  },
  {
    id: "wedding-corporate-favours",
    name: "Wedding, Nikah & Corporate Favours",
    category: "Gift Hampers",
    description:
      "Bespoke mini chocolate boxes and dessert favours with personalised monogram tags, crafted for weddings, Eid, Diwali & corporate gifting.",
    badge: "Bulk Orders",
    highlights: ["Custom Branding/Tags", "Bulk Pricing", "Freshly Packed"],
    image: "/images/gift-hamper.jpg",
    packInfo: "Customised from 25 to 500+ boxes",
  },
];
