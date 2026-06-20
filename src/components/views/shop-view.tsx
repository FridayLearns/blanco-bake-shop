"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useRouter } from "@/lib/router/store";
import { useCart } from "@/lib/cart-store";
import { useWishlist } from "@/lib/wishlist-store";
import { Reveal, Stagger, staggerItem } from "@/components/blanco/motion";
import { products, categories } from "@/lib/data/products";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from "@/components/ui/select";
import {
  Search, Star, Heart, ShoppingBag, X, ArrowRight, Home, ChevronRight, SlidersHorizontal, Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const formatPKR = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

type SortKey = "popular" | "price-asc" | "price-desc" | "rating";

function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            "size-3.5",
            i <= Math.round(rating) ? "fill-blanco-gold text-blanco-gold" : "fill-none text-blanco-gold/30"
          )}
        />
      ))}
    </div>
  );
}

export function ShopView() {
  const navigate = useRouter((s) => s.navigate);
  const params = useRouter((s) => s.params);
  const addItem = useCart((s) => s.addItem);
  const wishToggle = useWishlist((s) => s.toggle);
  const wishHas = useWishlist((s) => s.has);

  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>(params.cat || "all");
  const [sort, setSort] = useState<SortKey>("popular");
  const [visible, setVisible] = useState(12);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const matchesQ =
        !query ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
        p.subCategory.toLowerCase().includes(query.toLowerCase());
      const matchesC = cat === "all" || p.category === cat;
      return matchesQ && matchesC;
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case "price-asc": return a.price - b.price;
        case "price-desc": return b.price - a.price;
        case "rating": return b.rating - a.rating;
        default: return Number(b.bestSeller) - Number(a.bestSeller) || b.reviewCount - a.reviewCount;
      }
    });
    return list;
  }, [query, cat, sort]);

  const shown = filtered.slice(0, visible);

  return (
    <div className="pt-24">
      {/* Header band */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blanco-cream-deep/50 to-transparent">
        <div className="pointer-events-none absolute inset-0 pattern-damask opacity-[0.05]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-10 pb-10">
          <nav className="flex items-center gap-1.5 text-xs text-blanco-cocoa/55 mb-5">
            <button onClick={() => navigate("home")} className="flex items-center gap-1 hover:text-blanco-gold transition-colors">
              <Home className="size-3.5" /> Home
            </button>
            <ChevronRight className="size-3.5" />
            <span className="text-blanco-cocoa font-medium">Shop</span>
          </nav>

          <Reveal className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blanco-gold/30 bg-blanco-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-blanco-gold-dark">
                <Sparkles className="size-3" /> Fresh daily
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.02] text-blanco-cocoa">
              The <span className="text-gold-gradient">Shop</span>
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-blanco-cocoa/65 leading-relaxed">
              Every loaf, croissant and cake is baked fresh each dawn. Browse the full counter, filter by craving,
              and add your favourites to the basket.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter toolbar (static — scrolls with content so it never obstructs) */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="glass-white rounded-2xl border border-blanco-gold/25 p-3 shadow-[0_8px_30px_-12px_rgba(74,55,40,0.18)]">
            <div className="flex flex-col lg:flex-row gap-3">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-blanco-cocoa/40" />
                <Input
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setVisible(12); }}
                  placeholder="Search breads, cakes, croissants…"
                  className="pl-9 h-11 bg-white/70 border-blanco-gold/20 focus-visible:border-blanco-gold focus-visible:ring-blanco-gold/20"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-blanco-cocoa/40 hover:text-blanco-cocoa hover:bg-blanco-gold/10"
                    aria-label="Clear search"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>

              {/* Sort */}
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-blanco-cocoa/45 shrink-0" />
                <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                  <SelectTrigger className="w-[180px] h-11 bg-white/70 border-blanco-gold/20 focus-visible:border-blanco-gold">
                    <SelectValue placeholder="Sort" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most popular</SelectItem>
                    <SelectItem value="rating">Top rated</SelectItem>
                    <SelectItem value="price-asc">Price: low to high</SelectItem>
                    <SelectItem value="price-desc">Price: high to low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Category chips */}
            <div className="mt-3 flex flex-wrap gap-2 pt-3 border-t border-blanco-gold/15">
              <button
                onClick={() => { setCat("all"); setVisible(12); }}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all",
                  cat === "all"
                    ? "bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white shadow-[0_3px_10px_-2px_rgba(212,175,55,0.5)]"
                    : "bg-white/60 text-blanco-cocoa/70 border border-blanco-gold/20 hover:border-blanco-gold/50 hover:text-blanco-cocoa"
                )}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => { setCat(c.slug); setVisible(12); }}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide capitalize transition-all",
                    cat === c.slug
                      ? "bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white shadow-[0_3px_10px_-2px_rgba(212,175,55,0.5)]"
                      : "bg-white/60 text-blanco-cocoa/70 border border-blanco-gold/20 hover:border-blanco-gold/50 hover:text-blanco-cocoa"
                  )}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Results count + active filter */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mt-6 flex items-center justify-between">
        <p className="text-sm text-blanco-cocoa/60">
          <span className="font-semibold text-blanco-cocoa">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "product" : "products"}
          {cat !== "all" && <span className="ml-1">in <span className="capitalize text-blanco-cocoa">{cat}</span></span>}
        </p>
        {cat !== "all" && (
          <button
            onClick={() => setCat("all")}
            className="flex items-center gap-1 text-xs text-blanco-cocoa/60 hover:text-blanco-gold transition-colors"
          >
            <X className="size-3" /> Clear filter
          </button>
        )}
      </div>

      {/* Product grid */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        {shown.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-24">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-blanco-gold/15 blur-2xl rounded-full" />
              <div className="relative w-24 h-24 rounded-full bg-white border-2 border-blanco-gold/30 flex items-center justify-center">
                <Search className="size-10 text-blanco-cocoa/40" />
              </div>
            </div>
            <h3 className="font-serif text-2xl text-blanco-cocoa mb-2">No matches found</h3>
            <p className="text-sm text-blanco-cocoa/60 max-w-sm mb-6">
              We couldn&apos;t find anything for “{query}”. Try a different search or browse the full counter.
            </p>
            <Button
              onClick={() => { setQuery(""); setCat("all"); }}
              className="h-11 px-6 rounded-xl bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white"
            >
              Reset filters
            </Button>
          </div>
        ) : (
          <Stagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {shown.map((p) => {
              const inWish = wishHas(p.id);
              return (
                <motion.article key={p.id} variants={staggerItem} className="blanco-card overflow-hidden flex flex-col group">
                  <div className="relative arch-top overflow-hidden">
                    <button
                      onClick={() => navigate("product", { id: p.slug })}
                      className="block w-full"
                      aria-label={`View ${p.name}`}
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </button>
                    {/* Badges */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      {p.bestSeller && (
                        <span className="rounded-full bg-blanco-cocoa/90 text-blanco-gold text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 backdrop-blur">
                          Best Seller
                        </span>
                      )}
                      {p.oldPrice && (
                        <span className="rounded-full bg-gradient-to-r from-[#c0504d] to-[#a83f3c] text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
                          Sale
                        </span>
                      )}
                    </div>
                    {/* Wishlist */}
                    <button
                      onClick={() => { wishToggle({ id: p.id, name: p.name, price: p.price, image: p.image, slug: p.slug }); toast.success(inWish ? "Removed from wishlist" : "Saved to wishlist"); }}
                      className={cn(
                        "absolute top-2 right-2 size-8 rounded-full flex items-center justify-center backdrop-blur transition-all",
                        inWish ? "bg-blanco-rose/90 text-white" : "bg-white/80 text-blanco-cocoa/60 hover:text-blanco-rose hover:bg-white"
                      )}
                      aria-label={inWish ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart className={cn("size-4", inWish && "fill-current")} />
                    </button>
                  </div>

                  <div className="p-3 sm:p-4 flex flex-col flex-1">
                    <button onClick={() => navigate("product", { id: p.slug })} className="text-left">
                      <h3 className="font-serif text-sm sm:text-base text-blanco-cocoa leading-tight line-clamp-1 group-hover:text-blanco-gold-dark transition-colors">
                        {p.name}
                      </h3>
                    </button>
                    <div className="mt-1 flex items-center gap-1.5">
                      <Stars rating={p.rating} />
                      <span className="text-[10px] text-blanco-cocoa/50">({p.reviewCount})</span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-blanco-cocoa/50 capitalize">{p.subCategory}</p>

                    <div className="mt-auto pt-3 flex items-end justify-between gap-2">
                      <div className="flex flex-col">
                        <span className="font-serif text-base sm:text-lg font-bold text-blanco-cocoa">
                          {formatPKR(p.price)}
                        </span>
                        {p.oldPrice && (
                          <span className="text-[10px] text-blanco-cocoa/40 line-through">{formatPKR(p.oldPrice)}</span>
                        )}
                      </div>
                      <Button
                        size="sm"
                        onClick={() => { addItem({ id: p.id, name: p.name, price: p.price, image: p.image }); toast.success(`${p.name} added to cart`); }}
                        className="h-9 w-9 p-0 rounded-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white shadow-[0_3px_10px_-2px_rgba(212,175,55,0.5)] hover:scale-105 transition-transform"
                        aria-label={`Add ${p.name} to cart`}
                      >
                        <ShoppingBag className="size-4" />
                      </Button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </Stagger>
        )}

        {/* Load more */}
        {visible < filtered.length && (
          <div className="mt-10 flex justify-center">
            <Button
              onClick={() => setVisible((v) => v + 8)}
              variant="outline"
              className="h-11 px-8 rounded-xl border-blanco-gold/40 text-blanco-cocoa hover:bg-blanco-gold/10 hover:border-blanco-gold"
            >
              Load more ({filtered.length - visible} left)
            </Button>
          </div>
        )}
      </section>

      {/* Custom order CTA */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-20">
        <Reveal>
          <div className="blanco-card-cocoa rounded-3xl p-8 sm:p-10 grid md:grid-cols-[1fr_auto] items-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="size-4 text-blanco-gold" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blanco-gold">Can&apos;t find it?</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-blanco-cream">Build a custom celebration cake</h3>
              <p className="text-sm text-blanco-cream/65 mt-2 max-w-xl">
                Tiers, flavours, frosting, message & delivery — designed to order with 72-hour lead time.
              </p>
            </div>
            <Button
              onClick={() => navigate("custom")}
              className="h-12 px-7 rounded-xl bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white shadow-[0_6px_20px_-4px_rgba(212,175,55,0.6)] hover:-translate-y-0.5 transition-all"
            >
              Start your order
              <ArrowRight className="size-4 ml-1" />
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export default ShopView;
