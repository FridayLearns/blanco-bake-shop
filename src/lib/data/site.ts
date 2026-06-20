// Blanco Bake Shop — global site configuration

export const siteConfig = {
  name: "Blanco Bake Shop",
  tagline: "Artisan Bakery · Wah Cantt",
  shortDescription:
    "Handcrafted breads, croissants, cakes, biscuits & preserves — baked fresh every dawn in Wah Cantt.",
  description:
    "Blanco Bake Shop is an artisan bakery in Wah Cantt crafting slow-fermented breads, buttery croissants, celebration cakes, rusks, biscuits and small-batch jams. Baked fresh daily with stone-milled flour, European butter and zero shortcuts.",
  url: "https://blancobakeshop.example.com",
  ogImage: "/api/og",
  location: {
    line1: "Main Boulevard, Wah Cantt",
    city: "Wah Cantt",
    region: "Punjab",
    country: "Pakistan",
    postalCode: "47040",
    mapQuery: "Blanco+Bake+Shop+Wah+Cantt",
    mapEmbed:
      "https://www.google.com/maps?q=Wah+Cantt,Punjab,Pakistan&output=embed",
    lat: 33.7565,
    lng: 72.7412,
  },
  contact: {
    phone: "+92 300 1234567",
    phoneHref: "tel:+923001234567",
    whatsapp: "+92 300 1234567",
    whatsappHref: "https://wa.me/923001234567",
    email: "hello@blancobakeshop.com",
    emailHref: "mailto:hello@blancobakeshop.com",
  },
  hours: [
    { day: "Monday – Friday", time: "7:00 AM – 10:00 PM" },
    { day: "Saturday", time: "7:00 AM – 11:00 PM" },
    { day: "Sunday", time: "8:00 AM – 10:00 PM" },
  ],
  social: {
    instagram: "https://instagram.com/blancobakeshop",
    facebook: "https://facebook.com/blancobakeshop",
    tiktok: "https://tiktok.com/@blancobakeshop",
    pinterest: "https://pinterest.com/blancobakeshop",
  },
  stats: [
    { label: "Bakes daily", value: 1200, suffix: "+" },
    { label: "Years of craft", value: 14, suffix: "" },
    { label: "Signature recipes", value: 86, suffix: "" },
    { label: "Happy customers", value: 48000, suffix: "+" },
  ],
  features: [
    { icon: "Wheat", title: "Stone-milled flour", desc: "Locally sourced heritage grains, milled fresh weekly." },
    { icon: "Clock", title: "Baked at dawn", desc: "Every loaf is proofed overnight and baked before sunrise." },
    { icon: "Leaf", title: "Clean labels", desc: "No preservatives, no improvers — just flour, water, salt, time." },
    { icon: "Truck", title: "Fresh delivery", desc: "Same-day delivery across Wah Cantt & Islamabad." },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
