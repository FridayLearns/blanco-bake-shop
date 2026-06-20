// Blanco Bake Shop — Baking classes / workshops

export interface BakingClass {
  id: string;
  slug: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  durationHrs: number;
  sessions: number;
  price: number;
  seats: number;
  image: string;
  blurb: string;
  learn: string[];
  schedule: string;
  nextDates: string[];
}

export const bakingClasses: BakingClass[] = [
  {
    id: "c1",
    slug: "sourdough-from-scratch",
    title: "Sourdough From Scratch",
    level: "Beginner",
    durationHrs: 4,
    sessions: 2,
    price: 8500,
    seats: 8,
    image: "/products/sourdough.png",
    blurb:
      "Build your own starter, master the fold, and walk out with a blistered, open-crumbed loaf — plus a jar of Mama's descendant to keep baking at home.",
    learn: [
      "Starting & maintaining a healthy levain",
      "Autolyse, fold & shape technique",
      "Scoring for an open ear",
      "Home-oven steam tricks",
    ],
    schedule: "Sat–Sun, 9:00 AM – 1:00 PM",
    nextDates: ["2025-10-11", "2025-10-25", "2025-11-08"],
  },
  {
    id: "c2",
    slug: "croissant-lamination-masterclass",
    title: "Croissant Lamination Masterclass",
    level: "Intermediate",
    durationHrs: 5,
    sessions: 2,
    price: 12000,
    seats: 6,
    image: "/products/croissant.png",
    blurb:
      "Two days inside the pastry bench. We'll laminate 81 layers, shape a tray of croissants and pain au chocolat, and crack the code on that shattering crust.",
    learn: [
      "Détrempe & beurrage fundamentals",
      "Three-fold vs four-fold geometry",
      "Temperature & proofing control",
      "Bake & honeycomb evaluation",
    ],
    schedule: "Sat–Sun, 10:00 AM – 3:00 PM",
    nextDates: ["2025-10-18", "2025-11-01", "2025-11-15"],
  },
  {
    id: "c3",
    slug: "celebration-cake-atelier",
    title: "Celebration Cake Atelier",
    level: "Intermediate",
    durationHrs: 6,
    sessions: 3,
    price: 18000,
    seats: 6,
    image: "/products/red-velvet-cake.png",
    blurb:
      "From sponge to showpiece. Layer, fill, crumb-coat and finish a two-tier celebration cake with smooth buttercream and a hand-piped floral finish.",
    learn: [
      "Sponge levelling & syruping",
      "Italian meringue buttercream",
      "Crumb coat & sharp-edge finish",
      "Piping florals & lettering",
    ],
    schedule: "Fri–Sun, 2:00 PM – 6:00 PM",
    nextDates: ["2025-10-24", "2025-11-14", "2025-12-05"],
  },
  {
    id: "c4",
    slug: "artisan-bread-basket",
    title: "The Artisan Bread Basket",
    level: "Beginner",
    durationHrs: 3,
    sessions: 1,
    price: 5500,
    seats: 10,
    image: "/products/whole-wheat-bread.png",
    blurb:
      "A single Saturday of focaccia, milk bread rolls and a rustic country loaf — the perfect first step into home bread baking.",
    learn: [
      "No-knead overnight dough",
      "Focaccia dimpling & topping",
      "Soft milk roll shaping",
      "Reading dough by feel",
    ],
    schedule: "Saturday, 10:00 AM – 1:00 PM",
    nextDates: ["2025-10-11", "2025-10-25", "2025-11-22"],
  },
  {
    id: "c5",
    slug: "pastry-dessert-essentials",
    title: "Pastry & Dessert Essentials",
    level: "Advanced",
    durationHrs: 5,
    sessions: 2,
    price: 14000,
    seats: 6,
    image: "/products/eclair.png",
    blurb:
      "Choux, crème pâtissière, tart dough and a glazed éclair finish — the building blocks of classic French pastry in a working bakery kitchen.",
    learn: [
      "Choux paste & piping",
      "Crème pâtissière variations",
      "Sablé tart shell",
      "Glazing & presentation",
    ],
    schedule: "Sat–Sun, 11:00 AM – 4:00 PM",
    nextDates: ["2025-11-02", "2025-11-16", "2025-12-07"],
  },
  {
    id: "c6",
    slug: "jam-preserve-workshop",
    title: "Jam & Preserve Workshop",
    level: "Beginner",
    durationHrs: 2,
    sessions: 1,
    price: 4000,
    seats: 10,
    image: "/products/strawberry-jam.png",
    blurb:
      "Take home three jars of seasonal preserve and the confidence to never buy supermarket jam again. Copper-pan, low-sugar, fruit-forward.",
    learn: [
      "Open-pan copper cooking",
      "Setting point & wrinkle test",
      "Low-sugar formulation",
      "Safe water-bath sealing",
    ],
    schedule: "Saturday, 3:00 PM – 5:00 PM",
    nextDates: ["2025-10-18", "2025-11-08", "2025-11-29"],
  },
];
