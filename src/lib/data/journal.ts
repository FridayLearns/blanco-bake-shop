// Blanco Bake Shop — Journal / Blog articles

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: "Recipes" | "Behind the Bench" | "Stories" | "Guides";
  readMins: number;
  date: string;
  author: string;
  authorRole: string;
  image: string;
  tags: string[];
  body: string[]; // paragraphs (markdown-lite, **bold** supported)
}

export const journalArticles: JournalArticle[] = [
  {
    id: "j1",
    slug: "the-science-of-sourdough",
    title: "The Quiet Science of Sourdough",
    excerpt:
      "Why a 36-hour cold ferment turns flour, water and salt into something that tastes like a place.",
    category: "Behind the Bench",
    readMins: 6,
    date: "2025-09-12",
    author: "Aun Blanco",
    authorRole: "Head Baker & Founder",
    image: "/products/sourdough.png",
    tags: ["sourdough", "fermentation", "bread"],
    body: [
      "There are no shortcuts in sourdough. Our starter — named **Mama** — has been alive since 2011, fed twice a day with stone-milled whole wheat. She smells of green apple and toasted hazelnut, and she is, in every loaf we sell, the single most important ingredient.",
      "We mix late at night, autolyse for an hour, then fold the dough every thirty minutes for three hours before a long, slow sleep in the retarder at 4°C. **36 hours later**, the loaves hit a 260°C deck oven and bloom into the open crumb and blistered crust our regulars queue for.",
      "The point isn't romance. The point is that **time does the work no additive can**. A long ferment breaks down phytic acid, develops flavour, and makes the bread genuinely easier to digest. It's slower, costlier, and worth every minute.",
    ],
  },
  {
    id: "j2",
    slug: "croissant-lamination-diary",
    title: "A Diary of 81 Layers",
    excerpt: "A week in the life of a croissant — butter, folds, temperature and the geometry of flake.",
    category: "Guides",
    readMins: 5,
    date: "2025-08-28",
    author: "Sana Malik",
    authorRole: "Pastry Lead",
    image: "/products/croissant.png",
    tags: ["croissant", "lamination", "pastry"],
    body: [
      "A proper croissant is an engineering problem disguised as breakfast. We fold European butter — 84% fat — into a détrempe three times to create **81 distinct layers**, each thinner than a human hair.",
      "Temperature is everything. The dough room sits at 14°C. The butter must be **plastic, not melting**. If the butter shatters, you get brioche. If it melts, you get bread. The window between the two is maybe six minutes.",
      "We proof the shaped croissants at 26°C for two hours, then bake at 220°C falling to 180°C. The honeycomb interior, the shattering crust, the butter that lingers — it's all decided in those folds.",
    ],
  },
  {
    id: "j3",
    slug: "why-we-stone-mill",
    title: "Why We Stone-Mill Our Own Flour",
    excerpt: "A small granite mill, a lot of dust, and the difference between bread that nourishes and bread that merely fills.",
    category: "Stories",
    readMins: 4,
    date: "2025-08-10",
    author: "Aun Blanco",
    authorRole: "Head Baker & Founder",
    image: "/products/whole-wheat-bread.png",
    tags: ["flour", "sourcing", "craft"],
    body: [
      "Industrial roller-milling strips the bran and germ, leaving shelf-stable white flour that bakes consistently and tastes of almost nothing. We bought a small granite stone mill in 2019 and never went back.",
      "Stone-milling keeps the **germ oils, the bran fibre, and the flavour** intact. The flour is alive — it changes with the harvest, the humidity, the week. Our bakers have to *listen* to the dough again.",
      "It costs more, bakes less predictably, and goes rancid in a week. We mill twice a week and use it within four days. That's the deal. The bread is the proof.",
    ],
  },
  {
    id: "j4",
    slug: "celebration-cake-guide",
    title: "How to Order the Perfect Celebration Cake",
    excerpt: "Sizes, tiers, flavours, lead times and the one question we always ask first.",
    category: "Guides",
    readMins: 7,
    date: "2025-07-22",
    author: "Hira Sheikh",
    authorRole: "Cake Atelier",
    image: "/products/red-velvet-cake.png",
    tags: ["cakes", "custom", "events"],
    body: [
      "The first question isn't *what flavour* — it's *how many people, and what's the moment*. A first birthday photographed in golden hour wants something different from a 200-guest walima.",
      "Our tiers start at **6-inch / 8 servings** and scale to a **four-tier showpiece** for 150+. We need 72 hours for buttercream cakes and 5 days for fondant work.",
      "Flavours rotate seasonally, but the signatures — **red velvet with cream cheese, dark chocolate ganache, vanilla bean sponge** — are always on. Bring us a moodboard. We'll bring it to life.",
    ],
  },
  {
    id: "j5",
    slug: "the-jam-preserve-philosophy",
    title: "Small-Batch Jams, Low Sugar, Real Fruit",
    excerpt: "Why our marmalade is 60% fruit and open-pan cooked, never industrially set.",
    category: "Behind the Bench",
    readMins: 4,
    date: "2025-06-30",
    author: "Aun Blanco",
    authorRole: "Head Baker & Founder",
    image: "/products/strawberry-jam.png",
    tags: ["jams", "preserves", "seasonal"],
    body: [
      "Most commercial jam is 50% sugar, set with commercial pectin, and cooked in minutes. Ours is **60% fruit**, cooked open-pan in copper for nearly an hour, set only by the fruit's own pectin and a touch of lemon.",
      "The result is a looser, brighter, *fruitier* preserve — the kind that slides off a spoon and tastes like the season it came from. Strawberry in spring, apricot in early summer, marmalade through winter.",
      "We make 40 jars at a time. When they're gone, they're gone.",
    ],
  },
  {
    id: "j6",
    slug: "a-day-at-the-bench",
    title: "A Day at the Blanco Bench",
    excerpt: "From the 4 AM fire-up to the last loaf at dusk — the rhythm of a working bakery.",
    category: "Stories",
    readMins: 8,
    date: "2025-06-05",
    author: "Sana Malik",
    authorRole: "Pastry Lead",
    image: "/products/cinnamon-roll.png",
    tags: ["diary", "craft", "bakery life"],
    body: [
      "**4:00 AM.** The deck ovens have been holding at 260°C since midnight. First the sourdough — scored, loaded, steamed. The hiss of water on hot stone is the sound the day begins with.",
      "**6:30 AM.** Croissants and pain au chocolat come out. The morning regulars arrive with their own bags. We know their orders by heart.",
      "**10:00 AM.** The cake atelier takes over — levelling sponges, whipping buttercream, assembling tiers for the weekend. By noon the bread team is mixing tomorrow's preferments.",
      "**4:00 PM.** Afternoon tea bake: cinnamon rolls, scones, eclairs. The shop smells of cinnamon and caramelised butter.",
      "**9:00 PM.** Last clean-down. Feed Mama. Set the retarder. Lock up. Do it again tomorrow.",
    ],
  },
];

export const journalCategories = [
  "All",
  "Recipes",
  "Behind the Bench",
  "Stories",
  "Guides",
] as const;
