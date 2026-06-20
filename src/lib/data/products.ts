// Blanco Bake Shop - Product Catalog Data
// Source of truth for all bakery products, categories, and reviews.

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  price: number;
  oldPrice?: number;
  image: string;
  gallery: string[];
  rating: number;
  reviewCount: number;
  bestSeller: boolean;
  featured: boolean;
  subCategory: string;
  category: string; // category slug
  tags: string[];
  ingredients: string[];
  reviews: ProductReview[];
}

export interface ProductReview {
  id: string;
  authorName: string;
  authorAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
  helpful: number;
  verified: boolean;
  date: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string; // lucide icon name
  subCategories: string[];
  accent: string;
}

export const categories: Category[] = [
  {
    id: "cat-bread",
    name: "Breads",
    slug: "bread",
    description: "Handcrafted loaves baked fresh every dawn",
    icon: "Wheat",
    accent: "from-amber-400 to-yellow-600",
    subCategories: ["Whole Wheat", "Milk Bread", "Banana Bread", "Chocolate Bread", "Sourdough", "Garlic Bread", "Multigrain", "Brioche"],
  },
  {
    id: "cat-croissant",
    name: "Croissants",
    slug: "croissant",
    description: "Buttery, flaky French-style pastries",
    icon: "Croissant",
    accent: "from-orange-300 to-amber-500",
    subCategories: ["Butter", "Chocolate", "Almond", "Pain au Chocolat", "Ham & Cheese", "Spinach"],
  },
  {
    id: "cat-cake",
    name: "Cakes",
    slug: "cake",
    description: "Celebration cakes for every occasion",
    icon: "Cake",
    accent: "from-pink-300 to-rose-500",
    subCategories: ["Cream Cake", "Pineapple Cake", "Chocolate Cake", "Milk Cake", "Almond Cake", "Party Cake", "Red Velvet", "Cheesecake", "Fruit Cake", "Coffee Cake"],
  },
  {
    id: "cat-bun",
    name: "Buns",
    slug: "bun",
    description: "Soft pillowy buns for burgers & sliders",
    icon: "Cookie",
    accent: "from-yellow-300 to-orange-400",
    subCategories: ["Burger Bun", "Hot Dog Bun", "Dinner Roll", "Brioche Bun", "Pretzel Bun", "Sweet Bun"],
  },
  {
    id: "cat-rusk",
    name: "Rusk",
    slug: "rusk",
    description: "Crunchy twice-baked treats for chai time",
    icon: "Bread",
    accent: "from-amber-300 to-orange-500",
    subCategories: ["Plain Rusk", "Cardamom Rusk", "Almond Rusk", "Sooji Rusk", "Sugar Rusk"],
  },
  {
    id: "cat-biscuit",
    name: "Biscuits",
    slug: "biscuit",
    description: "Crisp cookies & biscuits in classic flavors",
    icon: "Cookie",
    accent: "from-amber-400 to-amber-600",
    subCategories: ["Chocolate Chip", "Butter Biscuit", "Marie", "Ginger", "Oatmeal", "Sandwich Biscuit", "Coconut", "Almond"],
  },
  {
    id: "cat-jam",
    name: "Jams",
    slug: "jam",
    description: "Small-batch fruit preserves & spreads",
    icon: "Cherry",
    accent: "from-red-400 to-rose-600",
    subCategories: ["Strawberry", "Apricot", "Mixed Fruit", "Apple", "Mango", "Orange Marmalade", "Fig"],
  },
  {
    id: "cat-pastry",
    name: "Pastries",
    slug: "pastry",
    description: "Delicate pastries & sweet treats",
    icon: "Candy",
    accent: "from-pink-300 to-fuchsia-500",
    subCategories: ["Eclair", "Danish", "Tart", "Donut", "Cinnamon Roll", "Muffin", "Cupcake"],
  },
];

// Helper to build reviews
function r(
  id: string,
  authorName: string,
  rating: number,
  title: string,
  comment: string,
  date: string,
  verified = true,
  helpful = 0,
  images: string[] = []
): ProductReview {
  return { id, authorName, rating, title, comment, date, verified, helpful, images, authorAvatar: undefined };
}

export const products: Product[] = [
  // ===== CROISSANTS =====
  {
    id: "p-croissant-butter",
    name: "Classic Butter Croissant",
    slug: "classic-butter-croissant",
    description: "Flaky, buttery French-style croissant with 27 delicate layers.",
    longDescription: "Our signature croissant is made with European-style butter and folded 27 times over three days to create the perfect honeycomb interior. Each bite shatters into golden flakes, revealing a soft, airy crumb with a rich buttery aroma. Best enjoyed warm with your morning coffee.",
    price: 180,
    oldPrice: 220,
    image: "/products/croissant.png",
    gallery: ["/products/croissant.png"],
    rating: 4.7,
    reviewCount: 342,
    bestSeller: true,
    featured: true,
    subCategory: "Butter",
    category: "croissant",
    tags: ["bestseller", "vegetarian", "fresh-daily"],
    ingredients: ["French Butter", "Premium Flour", "Fresh Yeast", "Sea Salt", "Sugar", "Milk"],
    reviews: [
      r("rv1", "Ayesha K.", 5, "Absolutely divine!", "The flakiest croissant I've ever had in Wah Cantt. Buttery without being greasy. Pairs perfectly with their cappuccino.", "2024-12-10", true, 47),
      r("rv2", "Hamza A.", 5, "Better than Paris", "I studied in France and these remind me of the boulangerie near my apartment. The layers are incredible.", "2024-12-08", true, 31),
      r("rv3", "Sana M.", 4, "Great but small", "Tastes amazing but I wish they were slightly bigger. Still worth every rupee.", "2024-12-05", true, 12),
      r("rv4", "Bilal R.", 5, "My daily breakfast", "I come here every morning before work. The staff knows my order by heart now. Consistently perfect.", "2024-12-01", true, 28),
      r("rv5", "Fatima S.", 5, "Melt in your mouth", "Warm it up for 30 seconds and it's like it just came out of the oven. Heavenly.", "2024-11-28", true, 19),
    ],
  },
  {
    id: "p-croissant-chocolate",
    name: "Pain au Chocolat",
    slug: "pain-au-chocolat",
    description: "Buttery croissant dough wrapped around two batons of dark Belgian chocolate.",
    longDescription: "Our pain au chocolat uses the same laminated dough as our butter croissant, folded around two batons of 70% dark Belgian chocolate. The contrast of flaky pastry and molten chocolate makes this a customer favorite.",
    price: 240,
    image: "/products/pain-au-chocolat.png",
    gallery: ["/products/pain-au-chocolat.png"],
    rating: 4.8,
    reviewCount: 287,
    bestSeller: true,
    featured: false,
    subCategory: "Pain au Chocolat",
    category: "croissant",
    tags: ["bestseller", "vegetarian", "chocolate"],
    ingredients: ["French Butter", "Belgian Dark Chocolate", "Premium Flour", "Yeast", "Sugar", "Salt"],
    reviews: [
      r("rv6", "Zainab F.", 5, "Chocolate heaven", "The chocolate-to-pastry ratio is perfect. Not too sweet, just rich enough.", "2024-12-09", true, 22),
      r("rv7", "Usman T.", 5, "My kids' favorite", "Every Saturday treat. The chocolate inside stays gooey even when cooled.", "2024-12-07", true, 15),
    ],
  },
  {
    id: "p-croissant-almond",
    name: "Almond Croissant",
    slug: "almond-croissant",
    description: "Double-baked croissant filled with frangipane and toasted almond flakes.",
    longDescription: "We take our day-old butter croissants, slice them open, fill them with house-made almond frangipane, and bake them again until the edges caramelize. Finished with toasted almond flakes and a dusting of sugar.",
    price: 280,
    image: "/products/almond-croissant.png",
    gallery: ["/products/almond-croissant.png"],
    rating: 4.9,
    reviewCount: 198,
    bestSeller: false,
    featured: true,
    subCategory: "Almond",
    category: "croissant",
    tags: ["vegetarian", "nuts", "premium"],
    ingredients: ["French Butter", "Almond Frangipane", "Toasted Almonds", "Flour", "Sugar", "Eggs", "Rum Extract"],
    reviews: [
      r("rv8", "Maryam J.", 5, "Worth every calorie", "The almond filling is so fragrant. The sugar crust on top adds the perfect crunch.", "2024-12-06", true, 18),
      r("rv9", "Ali H.", 5, "Hidden gem", "Not many people order this but it's the best thing on the menu IMO.", "2024-12-03", true, 9),
    ],
  },

  // ===== CAKES =====
  {
    id: "p-cake-chocolate",
    name: "Belgian Chocolate Truffle Cake",
    slug: "belgian-chocolate-truffle-cake",
    description: "Three layers of moist chocolate sponge with silky ganache and gold leaf.",
    longDescription: "Our signature celebration cake features three layers of deep, moist dark chocolate sponge, each brushed with coffee syrup and filled with silky Belgian chocolate ganache. The entire cake is enrobed in glossy ganache and decorated with edible gold leaf — a true showstopper.",
    price: 2200,
    oldPrice: 2600,
    image: "/products/chocolate-cake.png",
    gallery: ["/products/chocolate-cake.png"],
    rating: 4.9,
    reviewCount: 524,
    bestSeller: true,
    featured: true,
    subCategory: "Chocolate Cake",
    category: "cake",
    tags: ["bestseller", "celebration", "chocolate", "premium"],
    ingredients: ["Belgian Dark Chocolate", "Cocoa Powder", "Fresh Cream", "Free-Range Eggs", "Butter", "Coffee", "Flour", "Sugar", "Gold Leaf"],
    reviews: [
      r("rv10", "Hira N.", 5, "Birthday showstopper", "Ordered for my daughter's birthday. Everyone asked where it was from. The gold leaf made it look so luxurious!", "2024-12-11", true, 56),
      r("rv11", "Kamran S.", 5, "Rich and not too sweet", "I'm not a sweets person but this cake is perfectly balanced. The ganache is to die for.", "2024-12-09", true, 34),
      r("rv12", "Nida A.", 4, "Amazing but pricey", "Tastes incredible but Rs 2200 is steep. Worth it for special occasions though.", "2024-12-04", true, 21),
      r("rv13", "Farhan M.", 5, "Best cake in town", "Tried every bakery in Wah Cantt. Blanco's chocolate cake is unmatched.", "2024-11-30", true, 42),
    ],
  },
  {
    id: "p-cake-pineapple",
    name: "Pineapple Cream Cake",
    slug: "pineapple-cream-cake",
    description: "Vanilla sponge with whipped cream, pineapple chunks, and cherry on top.",
    longDescription: "A nostalgic classic — light vanilla sponge layered with fresh whipped cream and juicy pineapple chunks, decorated with glazed cherry halves and toasted coconut. The perfect tea-time cake.",
    price: 1600,
    image: "/products/pineapple-cake.png",
    gallery: ["/products/pineapple-cake.png"],
    rating: 4.5,
    reviewCount: 312,
    bestSeller: true,
    featured: false,
    subCategory: "Pineapple Cake",
    category: "cake",
    tags: ["bestseller", "classic", "cream"],
    ingredients: ["Vanilla Sponge", "Fresh Whipped Cream", "Pineapple Chunks", "Glazed Cherries", "Coconut", "Sugar"],
    reviews: [
      r("rv14", "Rabia Q.", 5, "Tastes like childhood", "Reminds me of birthday cakes from the 90s. So light and fluffy.", "2024-12-08", true, 23),
      r("rv15", "Tariq J.", 4, "Good portion of pineapple", "Appreciate that they don't skimp on the fruit. Cream is fresh, not artificial tasting.", "2024-12-02", true, 11),
    ],
  },
  {
    id: "p-cake-redvelvet",
    name: "Red Velvet Cake",
    slug: "red-velvet-cake",
    description: "Cocoa-kissed red sponge with tangy cream cheese frosting.",
    longDescription: "Our red velvet features a tender, cocoa-kissed crimson sponge layered with tangy cream cheese frosting. The subtle cocoa flavor combined with the rich frosting creates that signature red velvet taste.",
    price: 1900,
    image: "/products/red-velvet-cake.png",
    gallery: ["/products/red-velvet-cake.png"],
    rating: 4.6,
    reviewCount: 241,
    bestSeller: false,
    featured: true,
    subCategory: "Cream Cake",
    category: "cake",
    tags: ["celebration", "cream-cheese", "premium"],
    ingredients: ["Red Velvet Sponge", "Cream Cheese", "Butter", "Cocoa", "Buttermilk", "Vanilla", "Powdered Sugar"],
    reviews: [
      r("rv16", "Sumera K.", 5, "Perfect cream cheese ratio", "The frosting-to-cake ratio is perfect. Tangy and sweet in balance.", "2024-12-07", true, 17),
      r("rv17", "Adnan B.", 4, "Beautiful color", "Vibrant red without being artificial. Good flavor, could be slightly more moist.", "2024-12-01", true, 8),
    ],
  },

  // ===== BREADS =====
  {
    id: "p-bread-sourdough",
    name: "Artisan Sourdough Loaf",
    slug: "artisan-sourdough-loaf",
    description: "Naturally leavened bread with crackly crust and open crumb.",
    longDescription: "Our sourdough is naturally leavened with a wild yeast starter we've maintained for over three years. Fermented slowly for 18 hours, it develops a complex tangy flavor, an open airy crumb, and a deep amber crackly crust. Perfect for avocado toast or dunking in soup.",
    price: 450,
    image: "/products/sourdough.png",
    gallery: ["/products/sourdough.png"],
    rating: 4.8,
    reviewCount: 187,
    bestSeller: true,
    featured: true,
    subCategory: "Sourdough",
    category: "bread",
    tags: ["bestseller", "natural", "vegan"],
    ingredients: ["Stone-Milled Flour", "Water", "Sea Salt", "Wild Yeast Starter"],
    reviews: [
      r("rv18", "Omar F.", 5, "Real sourdough!", "Finally a bakery that makes proper sourdough. The crust sings when you squeeze it.", "2024-12-10", true, 29),
      r("rv19", "Aimen R.", 5, "Great for toast", "Toasts up beautifully. The tang is just right — present but not overpowering.", "2024-12-05", true, 14),
    ],
  },
  {
    id: "p-bread-milk",
    name: "Soft Milk Bread",
    slug: "soft-milk-bread",
    description: "Pillowy soft Japanese-style milk bread, perfect for sandwiches.",
    longDescription: "Using the tangzhong method, our milk bread is impossibly soft and stays fresh for days. The golden top is egg-washed for a beautiful shine. Perfect for sandwiches, French toast, or simply with butter and jam.",
    price: 320,
    image: "/products/milk-bread.png",
    gallery: ["/products/milk-bread.png"],
    rating: 4.6,
    reviewCount: 256,
    bestSeller: true,
    featured: false,
    subCategory: "Milk Bread",
    category: "bread",
    tags: ["bestseller", "soft", "sandwich"],
    ingredients: ["Bread Flour", "Milk", "Butter", "Eggs", "Sugar", "Salt", "Yeast"],
    reviews: [
      r("rv20", "Gul N.", 5, "Stays soft for days", "Unlike other bakery breads, this stays soft even on day 3. My kids love it.", "2024-12-09", true, 19),
      r("rv21", "Waseem A.", 4, "Great for French toast", "Makes the best French toast. Slightly sweet which I like.", "2024-12-03", true, 7),
    ],
  },
  {
    id: "p-bread-banana",
    name: "Banana Walnut Bread",
    slug: "banana-walnut-bread",
    description: "Moist banana bread with toasted walnuts and a caramelized top.",
    longDescription: "Overripe bananas give this loaf its natural sweetness and incredible moisture. We fold in toasted walnuts for crunch and bake until the top is caramelized and crackly. Delicious toasted with butter.",
    price: 380,
    image: "/products/banana-bread.png",
    gallery: ["/products/banana-bread.png"],
    rating: 4.7,
    reviewCount: 143,
    bestSeller: false,
    featured: false,
    subCategory: "Banana Bread",
    category: "bread",
    tags: ["vegetarian", "nuts"],
    ingredients: ["Overripe Bananas", "Toasted Walnuts", "Flour", "Brown Sugar", "Butter", "Eggs", "Vanilla", "Cinnamon"],
    reviews: [
      r("rv22", "Hina T.", 5, "Perfect with tea", "Not too sweet, lots of banana flavor. The walnuts add great texture.", "2024-12-06", true, 13),
    ],
  },
  {
    id: "p-bread-wholewheat",
    name: "Whole Wheat Sandwich Bread",
    slug: "whole-wheat-sandwich-bread",
    description: "Hearty 100% whole wheat loaf, wholesome and nutty.",
    longDescription: "Made from stone-ground whole wheat flour, this loaf is rich in fiber and has a nutty, wholesome flavor. We add a touch of honey to balance the earthiness. Perfect for healthy sandwiches and toast.",
    price: 280,
    image: "/products/whole-wheat-bread.png",
    gallery: ["/products/whole-wheat-bread.png"],
    rating: 4.4,
    reviewCount: 98,
    bestSeller: false,
    featured: false,
    subCategory: "Whole Wheat",
    category: "bread",
    tags: ["healthy", "high-fiber", "vegan"],
    ingredients: ["Whole Wheat Flour", "Honey", "Olive Oil", "Salt", "Yeast"],
    reviews: [
      r("rv23", "Saad M.", 4, "Healthy option", "Good dense texture, exactly what whole wheat should be. My go-to for breakfast toast.", "2024-12-04", true, 6),
    ],
  },

  // ===== BUNS =====
  {
    id: "p-bun-burger",
    name: "Brioche Burger Buns (4pk)",
    slug: "brioche-burger-buns",
    description: "Buttery brioche buns with glossy egg-washed tops and sesame.",
    longDescription: "These brioche buns are enriched with butter and eggs for a tender, slightly sweet crumb that holds up to juicy burgers without falling apart. The tops are egg-washed and sprinkled with sesame seeds for a bakery-style finish.",
    price: 350,
    image: "/products/burger-buns.png",
    gallery: ["/products/burger-buns.png"],
    rating: 4.5,
    reviewCount: 167,
    bestSeller: true,
    featured: false,
    subCategory: "Brioche Bun",
    category: "bun",
    tags: ["bestseller", "brioche"],
    ingredients: ["Bread Flour", "Butter", "Eggs", "Milk", "Sugar", "Salt", "Yeast", "Sesame Seeds"],
    reviews: [
      r("rv24", "Junaid K.", 5, "Game changer for BBQ", "My homemade burgers taste like restaurant quality with these buns. Buttery and soft.", "2024-12-08", true, 16),
      r("rv25", "Amna S.", 4, "Tasty but delicate", "Delicious but they tear a bit easily. Toast them before using for best results.", "2024-12-02", true, 5),
    ],
  },
  {
    id: "p-bun-dinner",
    name: "Golden Dinner Rolls (6pk)",
    slug: "golden-dinner-rolls",
    description: "Soft pull-apart dinner rolls with buttery tops.",
    longDescription: "These pillowy soft dinner rolls are baked close together so they pull apart beautifully. Brushed with melted butter before and after baking, they have a golden top and feather-light interior. The perfect accompaniment to any meal.",
    price: 280,
    image: "/products/dinner-rolls.png",
    gallery: ["/products/dinner-rolls.png"],
    rating: 4.6,
    reviewCount: 112,
    bestSeller: false,
    featured: false,
    subCategory: "Dinner Roll",
    category: "bun",
    tags: ["soft", "buttery"],
    ingredients: ["Flour", "Milk", "Butter", "Eggs", "Sugar", "Salt", "Yeast"],
    reviews: [
      r("rv26", "Rida A.", 5, "Family favorite", "We buy these every weekend. Warm them up and they're irresistible.", "2024-12-07", true, 9),
    ],
  },

  // ===== RUSK =====
  {
    id: "p-rusk-cardamom",
    name: "Cardamom Sooji Rusk",
    slug: "cardamom-sooji-rusk",
    description: "Twice-baked semolina rusk infused with green cardamom.",
    longDescription: "A beloved Pakistani tea-time essential. Our rusk is made with fine semolina (sooji), ghee, and green cardamom, then twice-baked for maximum crunch. Perfect for dunking in chai — it holds its shape without getting soggy.",
    price: 220,
    image: "/products/cardamom-rusk.png",
    gallery: ["/products/cardamom-rusk.png"],
    rating: 4.7,
    reviewCount: 203,
    bestSeller: true,
    featured: false,
    subCategory: "Cardamom Rusk",
    category: "rusk",
    tags: ["bestseller", "chai-time", "cardamom"],
    ingredients: ["Semolina (Sooji)", "Ghee", "Green Cardamom", "Sugar", "Eggs", "Milk"],
    reviews: [
      r("rv27", "Bushra K.", 5, "Perfect with chai", "The cardamom flavor is lovely. Crunchy and not too hard like store-bought rusk.", "2024-12-09", true, 21),
      r("rv28", "Imran S.", 5, "Reminds me of ammi's", "Tastes just like homemade. The sooji gives it a great texture.", "2024-12-05", true, 12),
    ],
  },
  {
    id: "p-rusk-almond",
    name: "Almond Rusk",
    slug: "almond-rusk",
    description: "Crunchy rusk loaded with toasted almonds and a hint of rose.",
    longDescription: "Our premium rusk studded with toasted almond slivers and infused with a delicate rose essence. Twice-baked for that signature crunch. An elegant twist on the classic tea companion.",
    price: 280,
    image: "/products/almond-rusk.png",
    gallery: ["/products/almond-rusk.png"],
    rating: 4.5,
    reviewCount: 87,
    bestSeller: false,
    featured: false,
    subCategory: "Almond Rusk",
    category: "rusk",
    tags: ["premium", "nuts", "rose"],
    ingredients: ["Semolina", "Toasted Almonds", "Ghee", "Rose Essence", "Sugar", "Eggs"],
    reviews: [
      r("rv29", "Nadia F.", 4, "Fancy tea time", "The rose is subtle which is good. Lots of almonds in every bite.", "2024-12-03", true, 7),
    ],
  },

  // ===== BISCUITS =====
  {
    id: "p-biscuit-chocchip",
    name: "Chocolate Chip Cookies (6pk)",
    slug: "chocolate-chip-cookies",
    description: "Thick, chewy cookies with pools of dark chocolate.",
    longDescription: "Our cookies are baked with brown butter for a deep caramel flavor, loaded with chunks of dark chocolate that form melty pools. The edges are crisp while the centers stay chewy and soft. We sprinkle sea salt on top for that perfect sweet-salty balance.",
    price: 320,
    oldPrice: 380,
    image: "/products/choc-chip-cookies.png",
    gallery: ["/products/choc-chip-cookies.png"],
    rating: 4.8,
    reviewCount: 298,
    bestSeller: true,
    featured: true,
    subCategory: "Chocolate Chip",
    category: "biscuit",
    tags: ["bestseller", "chocolate", "fan-favorite"],
    ingredients: ["Brown Butter", "Dark Chocolate Chunks", "Brown Sugar", "Flour", "Eggs", "Vanilla", "Sea Salt"],
    reviews: [
      r("rv30", "Maha K.", 5, "Addictive!", "I cannot stop at one. The sea salt on top is genius. Best cookies I've had.", "2024-12-10", true, 38),
      r("rv31", "Bilal H.", 5, "Chewy perfection", "Exactly how a cookie should be — crispy edges, chewy center. So much chocolate.", "2024-12-06", true, 22),
      r("rv32", "Sara A.", 4, "A bit pricey", "Delicious but Rs 320 for 6 cookies is steep. Would buy more often if cheaper.", "2024-12-01", true, 10),
    ],
  },
  {
    id: "p-biscuit-butter",
    name: "Butter Shortbread Biscuits (8pk)",
    slug: "butter-shortbread-biscuits",
    description: "Crumbly melt-in-your-mouth shortbread with pure butter.",
    longDescription: "Made with just four ingredients — butter, flour, sugar, and a pinch of salt — our shortbread is rich, crumbly, and melts in your mouth. The tops are pricked with a fork in the traditional Scottish style. Perfect with tea or coffee.",
    price: 280,
    image: "/products/shortbread.png",
    gallery: ["/products/shortbread.png"],
    rating: 4.6,
    reviewCount: 134,
    bestSeller: false,
    featured: false,
    subCategory: "Butter Biscuit",
    category: "biscuit",
    tags: ["classic", "buttery", "vegetarian"],
    ingredients: ["Pure Butter", "Flour", "Caster Sugar", "Sea Salt"],
    reviews: [
      r("rv33", "Fauzia M.", 5, "Buttery bliss", "You can taste the quality of the butter. So tender and crumbly.", "2024-12-08", true, 11),
    ],
  },
  {
    id: "p-biscuit-ginger",
    name: "Spiced Ginger Biscuits (8pk)",
    slug: "spiced-ginger-biscuits",
    description: "Crisp snap cookies with crystallized ginger and warm spices.",
    longDescription: "These spicy ginger snaps are packed with ground ginger, cinnamon, and cloves, plus chunks of crystallized ginger for extra kick. They have a satisfying snap and a crackled sugar top. Perfect with a cup of chai.",
    price: 300,
    image: "/products/ginger-biscuits.png",
    gallery: ["/products/ginger-biscuits.png"],
    rating: 4.4,
    reviewCount: 76,
    bestSeller: false,
    featured: false,
    subCategory: "Ginger",
    category: "biscuit",
    tags: ["spiced", "crispy"],
    ingredients: ["Flour", "Crystallized Ginger", "Brown Sugar", "Butter", "Ground Ginger", "Cinnamon", "Cloves", "Molasses"],
    reviews: [
      r("rv34", "Kiran T.", 4, "Nice and spicy", "Good ginger kick. Not for those who don't like spice!", "2024-12-04", true, 5),
    ],
  },

  // ===== JAMS =====
  {
    id: "p-jam-strawberry",
    name: "Strawberry Rose Jam",
    slug: "strawberry-rose-jam",
    description: "Small-batch strawberry jam with a whisper of rosewater.",
    longDescription: "Made in small batches with hand-picked strawberries and a touch of rosewater, this jam captures the essence of summer. We use less sugar than commercial jams so the fruit flavor shines through. Beautiful on scones, toast, or swirled into yogurt.",
    price: 480,
    image: "/products/strawberry-jam.png",
    gallery: ["/products/strawberry-jam.png"],
    rating: 4.7,
    reviewCount: 119,
    bestSeller: true,
    featured: true,
    subCategory: "Strawberry",
    category: "jam",
    tags: ["bestseller", "small-batch", "artisan"],
    ingredients: ["Fresh Strawberries", "Cane Sugar", "Rosewater", "Lemon Juice", "Pectin"],
    reviews: [
      r("rv35", "Saima R.", 5, "So fragrant", "The rosewater is such a lovely touch. Tastes like a luxury hotel breakfast.", "2024-12-09", true, 15),
      r("rv36", "Daniyal A.", 4, "Real fruit taste", "You can tell it's made with real strawberries. Chunks of fruit throughout.", "2024-12-03", true, 8),
    ],
  },
  {
    id: "p-jam-apricot",
    name: "Apricot Vanilla Jam",
    slug: "apricot-vanilla-jam",
    description: "Golden apricot jam infused with Madagascar vanilla bean.",
    longDescription: "Sweet, sun-ripened apricots are simmered with real Madagascar vanilla bean for a jam that's golden, fragrant, and perfectly balanced. The vanilla adds depth without overpowering the fruit. Exceptional with cheese boards or on warm scones.",
    price: 520,
    image: "/products/apricot-jam.png",
    gallery: ["/products/apricot-jam.png"],
    rating: 4.6,
    reviewCount: 64,
    bestSeller: false,
    featured: false,
    subCategory: "Apricot",
    category: "jam",
    tags: ["premium", "vanilla", "artisan"],
    ingredients: ["Apricots", "Cane Sugar", "Madagascar Vanilla Bean", "Lemon Juice"],
    reviews: [
      r("rv37", "Asma K.", 5, "Pairs with cheese", "Served this with brie and crackers at a dinner party. Everyone wanted the source.", "2024-12-05", true, 6),
    ],
  },
  {
    id: "p-jam-marmalade",
    name: "Orange Marmalade",
    slug: "orange-marmalade",
    description: "Bitter-sweet Seville orange marmalade with thin peel.",
    longDescription: "A proper British-style marmalade made with bitter Seville oranges and thin-cut peel. The perfect balance of bitter and sweet, with a bright citrus zing. A classic companion to toast and croissants.",
    price: 420,
    image: "/products/marmalade.png",
    gallery: ["/products/marmalade.png"],
    rating: 4.5,
    reviewCount: 58,
    bestSeller: false,
    featured: false,
    subCategory: "Orange Marmalade",
    category: "jam",
    tags: ["classic", "citrus"],
    ingredients: ["Seville Oranges", "Cane Sugar", "Lemon Juice"],
    reviews: [
      r("rv38", "Ghazala M.", 4, "Properly bitter", "Love that it's not too sweet. The peel gives great texture.", "2024-12-02", true, 4),
    ],
  },

  // ===== PASTRIES =====
  {
    id: "p-pastry-eclair",
    name: "Chocolate Éclair",
    slug: "chocolate-eclair",
    description: "Choux pastry filled with vanilla custard, topped with chocolate glaze.",
    longDescription: "Our éclairs are made fresh daily with pâte à choux, piped full of silky vanilla bean custard, and glazed with dark chocolate ganache. The contrast of crisp shell, creamy custard, and rich chocolate is simply divine.",
    price: 220,
    image: "/products/eclair.png",
    gallery: ["/products/eclair.png"],
    rating: 4.7,
    reviewCount: 156,
    bestSeller: true,
    featured: false,
    subCategory: "Eclair",
    category: "pastry",
    tags: ["bestseller", "french", "chocolate"],
    ingredients: ["Choux Pastry", "Vanilla Custard", "Dark Chocolate", "Cream", "Sugar", "Eggs"],
    reviews: [
      r("rv39", "Zoya H.", 5, "Custard is divine", "So much custard inside — they don't skimp. The chocolate on top is perfect.", "2024-12-08", true, 14),
      r("rv40", "Bilal Q.", 4, "Need to eat fresh", "Amazing fresh but the shell softens by next day. Best eaten same day.", "2024-12-04", true, 6),
    ],
  },
  {
    id: "p-pastry-cinnamon",
    name: "Cinnamon Roll",
    slug: "cinnamon-roll",
    description: "Swirled brioche roll with cinnamon sugar and cream cheese glaze.",
    longDescription: "Our cinnamon rolls are made with brioche dough, swirled with a generous layer of cinnamon brown sugar, and baked until gooey. Topped with a drizzle of tangy cream cheese glaze. Best enjoyed warm — pure comfort in every bite.",
    price: 260,
    image: "/products/cinnamon-roll.png",
    gallery: ["/products/cinnamon-roll.png"],
    rating: 4.8,
    reviewCount: 178,
    bestSeller: true,
    featured: true,
    subCategory: "Cinnamon Roll",
    category: "pastry",
    tags: ["bestseller", "comfort", "warm"],
    ingredients: ["Brioche Dough", "Cinnamon", "Brown Sugar", "Butter", "Cream Cheese", "Powdered Sugar", "Vanilla"],
    reviews: [
      r("rv41", "Mahnoor S.", 5, "Gooey perfection", "Ask them to warm it up. The cream cheese glaze melts into the swirl. Incredible.", "2024-12-10", true, 26),
      r("rv42", "Ahmed R.", 5, "My weekend ritual", "Every Sunday morning I'm here for these. Can't start my week without one.", "2024-12-07", true, 18),
    ],
  },
  {
    id: "p-pastry-muffin",
    name: "Blueberry Muffin",
    slug: "blueberry-muffin",
    description: "Tall muffin with wild blueberries and a sparkling sugar crust.",
    longDescription: "Bakery-style tall muffins bursting with wild blueberries, topped with a crunchy sparkling sugar crust. The crumb is tender and moist, with bursts of juicy blueberry in every bite. Perfect breakfast treat.",
    price: 180,
    image: "/products/blueberry-muffin.png",
    gallery: ["/products/blueberry-muffin.png"],
    rating: 4.5,
    reviewCount: 92,
    bestSeller: false,
    featured: false,
    subCategory: "Muffin",
    category: "pastry",
    tags: ["breakfast", "fruit"],
    ingredients: ["Flour", "Wild Blueberries", "Buttermilk", "Butter", "Sugar", "Eggs", "Vanilla", "Sparkling Sugar"],
    reviews: [
      r("rv43", "Rabia N.", 4, "Lots of blueberries", "Packed with fruit which I love. The sugar top is a nice touch.", "2024-12-05", true, 5),
    ],
  },
];

// Helper functions
export function getBestSellers(): Product[] {
  return products.filter((p) => p.bestSeller);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.category === categorySlug);
}

export function getProductsBySubCategory(categorySlug: string, subCategory: string): Product[] {
  return products.filter(
    (p) => p.category === categorySlug && p.subCategory === subCategory
  );
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getAllReviews(): ProductReview[] {
  return products.flatMap((p) =>
    p.reviews.map((r) => ({ ...r, productName: p.name, productSlug: p.slug, productImage: p.image }))
  );
}
