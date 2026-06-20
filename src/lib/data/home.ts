// Blanco Bake Shop — home page supplementary data

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
  product: string;
  avatar?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Mahnoor Riaz",
    role: "Sunday regular",
    location: "Wah Cantt",
    rating: 5,
    quote:
      "The sourdough is the only bread my kids will actually finish. That blistered crust and the way it stays fresh for days — nothing else in the city comes close.",
    product: "Country Sourdough",
  },
  {
    id: "t2",
    name: "Bilal Ahmed",
    role: "Cafe owner",
    location: "Islamabad",
    rating: 5,
    quote:
      "We serve Blanco croissants at our café. Customers ask for them by name now. The lamination is genuinely Paris-level.",
    product: "Butter Croissant",
  },
  {
    id: "t3",
    name: "Fatima Khan",
    role: "Bride, 2025",
    location: "Rawalpindi",
    rating: 5,
    quote:
      "Our three-tier red velvet was the talk of the walima. The cream cheese frosting, the sponge — every guest wanted the baker's number.",
    product: "Red Velvet Cake",
  },
  {
    id: "t4",
    name: "Dr. Usman Ali",
    role: "Cardiology",
    location: "Wah Cantt",
    rating: 5,
    quote:
      "Clean labels matter to me. No preservatives, real flour, real fermentation. This is bread I can actually recommend to patients.",
    product: "Whole Wheat Bread",
  },
  {
    id: "t5",
    name: "Zara Hussain",
    role: "Food blogger",
    location: "Lahore",
    rating: 5,
    quote:
      "I drove two hours for the almond croissant and would do it again tomorrow. The frangipane, the flake, the sugar — chef's kiss.",
    product: "Almond Croissant",
  },
  {
    id: "t6",
    name: "Imran Sheikh",
    role: "Father of three",
    location: "Wah Cantt",
    rating: 5,
    quote:
      "Saturday morning isn't complete without Blanco cinnamon rolls. The kids fight over the last one every single week.",
    product: "Cinnamon Roll",
  },
];

export interface FaqItem {
  q: string;
  a: string;
  category: string;
}

export const faqs: FaqItem[] = [
  {
    category: "Orders",
    q: "How far ahead should I order a celebration cake?",
    a: "Buttercream cakes need 72 hours; fondant and tiered showpieces need 5 days. For walima-scale orders of 100+ servings, book two weeks ahead. Use the Custom Cakes page to build your order.",
  },
  {
    category: "Orders",
    q: "Do you deliver?",
    a: "Yes — same-day delivery across Wah Cantt and next-day across Islamabad & Rawalpindi. Orders placed before 11 AM ship the same day. Delivery is free over Rs. 4,000.",
  },
  {
    category: "Products",
    q: "Is your bread really preservative-free?",
    a: "Completely. We use stone-milled flour, water, salt, levain and time — nothing else. Loaves stay fresh 4–5 days at room temperature in a cloth bag.",
  },
  {
    category: "Products",
    q: "Are your croissants made with real butter?",
    a: "Always. We laminate with 84% fat European-style butter. No margarine, ever. That's why they cost what they cost.",
  },
  {
    category: "Dietary",
    q: "Do you have vegan or gluten-free options?",
    a: "Our sourdough is naturally vegan. We bake a gluten-free almond-flour loaf on Tuesdays and Fridays (pre-order). Several cakes can be made vegan on request — note it in your custom order.",
  },
  {
    category: "Classes",
    q: "Do I need experience for the baking classes?",
    a: "Beginner classes assume zero experience. Intermediate and advanced classes list their prerequisites on the class page. Every student takes home what they bake.",
  },
  {
    category: "Wholesale",
    q: "Do you supply cafés and restaurants?",
    a: "Yes — we supply 14 cafés across the twin cities with daily bread and viennoiserie. Email wholesale@blancobakeshop.com for a rate card and minimums.",
  },
  {
    category: "Visiting",
    q: "Can I watch the bakers work?",
    a: "The bench is visible from the shop floor through a glass wall. Best time to watch lamination is 9–11 AM; sourdough scoring happens at 4:30 AM (yes, really).",
  },
];

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
  icon: string;
}

export const processSteps: ProcessStep[] = [
  {
    num: "01",
    title: "Stone-mill the grain",
    desc: "Heritage wheat milled fresh twice a week on a granite stone — germ, bran, flavour intact.",
    icon: "Wheat",
  },
  {
    num: "02",
    title: "Slow ferment",
    desc: "A living starter and a 36-hour cold retard build flavour and digestibility no additive can.",
    icon: "Clock",
  },
  {
    num: "03",
    title: "Shape by hand",
    desc: "Every loaf, croissant and bun is shaped by a human hand. No automated lines, ever.",
    icon: "Hand",
  },
  {
    num: "04",
    title: "Bake at dawn",
    desc: "Loaded into a 260°C deck oven before sunrise, steamed, bloomed, and on the shelf by 7 AM.",
    icon: "Flame",
  },
];

export interface CollectionCard {
  id: string;
  title: string;
  count: number;
  image: string;
  category: string;
  desc: string;
}

export const collections: CollectionCard[] = [
  {
    id: "col-bread",
    title: "Daily Breads",
    count: 8,
    image: "/products/sourdough.png",
    category: "bread",
    desc: "Slow-fermented loaves & soft sandwich breads",
  },
  {
    id: "col-croissant",
    title: "Viennoiserie",
    count: 6,
    image: "/products/croissant.png",
    category: "croissant",
    desc: "Buttery, flaky, 81-layer pastries",
  },
  {
    id: "col-cake",
    title: "Cakes & Celebration",
    count: 5,
    image: "/products/red-velvet-cake.png",
    category: "cake",
    desc: "Tiered showpieces to weekday treats",
  },
  {
    id: "col-rusk",
    title: "Rusks & Biscuits",
    count: 7,
    image: "/products/almond-rusk.png",
    category: "rusk",
    desc: "Dunkable, crunchy, dangerously moreish",
  },
];

export interface InstagramPost {
  id: string;
  image: string;
  likes: number;
  caption: string;
}

export const instagramFeed: InstagramPost[] = [
  { id: "ig1", image: "/products/croissant.png", likes: 1284, caption: "81 layers. Zero shortcuts." },
  { id: "ig2", image: "/products/red-velvet-cake.png", likes: 2310, caption: "Three tiers, one walima." },
  { id: "ig3", image: "/products/sourdough.png", likes: 1765, caption: "Mama's 14th birthday loaf." },
  { id: "ig4", image: "/products/cinnamon-roll.png", likes: 980, caption: "Saturday morning energy." },
  { id: "ig5", image: "/products/pain-au-chocolat.png", likes: 1542, caption: "Batons of single-origin." },
  { id: "ig6", image: "/products/strawberry-jam.png", likes: 734, caption: "Open-pan, low-sugar, real fruit." },
];
