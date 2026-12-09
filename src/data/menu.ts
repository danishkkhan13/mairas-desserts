export type MenuCategory =
  | "All"
  | "Chocolate Bowls"
  | "Kunafa & Bites"
  | "Cakes & Hampers";

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: Exclude<MenuCategory, "All">;
  description: string;
  badge?: string;
  highlights: string[];
  image: string;
  packInfo: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "All",
  "Chocolate Bowls",
  "Kunafa & Bites",
  "Cakes & Hampers",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "classic-chocolate-bowl",
    name: "Classic Chocolate Bowl",
    price: "₹160",
    category: "Chocolate Bowls",
    description:
      "Rich, velvety layers of moist chocolate sponge and silky Belgian-style chocolate ganache—pure classic indulgence in every spoonful.",
    badge: "Bestseller",
    highlights: ["Freshly Layered", "Rich Ganache", "Eggless Available"],
    image: "/images/chocolate-bowls.jpg",
    packInfo: "Single serving bowl • Freshly prepared",
  },
  {
    id: "kitkat-chocolate-bowl",
    name: "KitKat Chocolate Bowl",
    price: "₹200",
    category: "Chocolate Bowls",
    description:
      "Creamy chocolate dessert bowl loaded with crunchy crushed KitKat wafers, smooth milk chocolate drizzle, and crisp wafer chunks.",
    badge: "Fan Favourite",
    highlights: ["Crunchy KitKat", "Milk Chocolate", "Made Fresh"],
    image: "/images/chocolate-bowls.jpg",
    packInfo: "Single serving bowl • Crispy wafer topping",
  },
  {
    id: "oreo-chocolate-bowl",
    name: "Oreo Chocolate Bowl",
    price: "₹200",
    category: "Chocolate Bowls",
    description:
      "Decadent chocolate cream and fudge layered with crushed Oreo cookies, dark chocolate drizzle, and a cookies-and-cream finish.",
    badge: "Most Loved",
    highlights: ["Crushed Oreo", "Cookies & Cream", "Rich Chocolate"],
    image: "/images/chocolate-bowls.jpg",
    packInfo: "Single serving bowl • Oreo crumble topping",
  },
  {
    id: "kunafa-bar",
    name: "Kunafa Chocolate Bar",
    price: "₹60",
    category: "Kunafa & Bites",
    description:
      "Crispy toasted kataifi pastry folded into creamy pistachio kunafa filling and encased in smooth, glossy handcrafted chocolate.",
    badge: "Trending",
    highlights: ["Crispy Kataifi", "Pistachio Filling", "Handcrafted"],
    image: "/images/kunafa-treats.jpg",
    packInfo: "1 Kunafa Bar • Fresh small-batch",
  },
  {
    id: "pani-puri-kunafa",
    name: "Pani Puri Kunafa (6 Pieces)",
    price: "₹120",
    category: "Kunafa & Bites",
    description:
      "A delightful fusion treat! Crisp chocolate-coated shells stuffed with crunchy pistachio kunafa cream and finished with rich chocolate drizzle.",
    badge: "Signature Fusion",
    highlights: ["6 Pieces Box", "Crunchy & Creamy", "Party Favourite"],
    image: "/images/kunafa-treats.jpg",
    packInfo: "Box of 6 pieces • Ideal for sharing",
  },
  {
    id: "fruit-and-nuts-bites",
    name: "Fruit & Nuts Bites (4 Pieces)",
    price: "₹60",
    category: "Kunafa & Bites",
    description:
      "Hand-tempered chocolate bites generously studded with roasted crunchy nuts and sweet dried fruits for a wholesome bite-sized treat.",
    badge: "Value Pack",
    highlights: ["4 Pieces Pack", "Roasted Nuts", "Dried Fruits"],
    image: "/images/fruit-nut-bites.jpg",
    packInfo: "Pack of 4 pieces • Great for gifting",
  },
  {
    id: "mairas-pink-hamper",
    name: "Maira's Pink Ribbon Gift Hamper",
    price: "Custom Quote",
    category: "Cakes & Hampers",
    description:
      "Curated keepsake boxes tied with blush satin ribbons—customise with Kunafa Bars, Fruit & Nuts Bites, Chocolate Bowls, and a personal card.",
    badge: "Custom Gifting",
    highlights: ["Custom Assortment", "Ribbon Packaging", "Bulk & Events"],
    image: "/images/gift-hamper.jpg",
    packInfo: "Customisable for birthdays, weddings & festive gifting",
  },
  {
    id: "blush-celebration-cake",
    name: "Bespoke Celebration Cakes",
    price: "Custom Quote",
    category: "Cakes & Hampers",
    description:
      "Handcrafted cakes and frosted cupcakes tailored to your celebration theme, flavour preference, and custom message.",
    badge: "Made to Order",
    highlights: ["100% Eggless Option", "Custom Flavours", "Pre-Order"],
    image: "/images/celebration-cakes.jpg",
    packInfo: "Pre-order 24–48 hours in advance",
  },
];
