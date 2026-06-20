"use client";

import * as React from "react";
import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "@/lib/router/store";
import { useCart } from "@/lib/cart-store";
import { BlancoMonogram } from "@/components/blanco/logo";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data/products";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  Sparkles, ArrowRight, ShoppingBag, Star, Flame, Cake, CalendarHeart, ChevronLeft, ChevronRight, PartyPopper, Check,
} from "lucide-react";

const formatPKR = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

/* ── Small shared pieces ──────────────────────────────────────── */

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "size-3.5",
            i < Math.round(rating) ? "fill-blanco-gold text-blanco-gold" : "fill-blanco-gold/15 text-blanco-gold/30"
          )}
        />
      ))}
    </div>
  );
}

function Arch({
  src, label, className, featured,
}: { src: string; label: string; className?: string; featured?: boolean }) {
  return (
    <div className={cn("relative group", className)}>
      <div className={cn(
        "relative overflow-hidden arch-top border-2 transition-all duration-500",
        featured
          ? "border-blanco-gold/60 shadow-[0_20px_60px_-20px_rgba(212,175,55,0.55)] glow-gold"
          : "border-blanco-gold/30 group-hover:border-blanco-gold/55"
      )}>
        <img src={src} alt={label} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-blanco-cocoa/35 via-transparent to-transparent" />
      </div>
      {/* glass label plate */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 glass-white rounded-full px-3 py-1.5 flex items-center gap-1.5 whitespace-nowrap">
        <span className="size-1.5 rounded-full bg-blanco-gold" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blanco-cocoa">{label}</span>
      </div>
    </div>
  );
}

/* ── Slide definitions ────────────────────────────────────────── */

interface SlideProps {
  navigate: (v: any, p?: any) => void;
  addItem: (item: any) => void;
}

/* SLIDE 1 — Welcome / Brand landing */
function SlideWelcome({ navigate }: SlideProps) {
  return (
    <div className="relative min-h-screen bg-blanco-cream overflow-hidden">
      <div className="pointer-events-none absolute inset-0 pattern-paper opacity-70" />
      <div className="pointer-events-none absolute inset-0 pattern-damask opacity-[0.06]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 pattern-stripes-gold opacity-60" />

      <Sparkles className="pointer-events-none absolute left-[8%] top-[24%] h-5 w-5 text-blanco-gold animate-sparkle" />
      <Sparkles className="pointer-events-none absolute right-[12%] top-[16%] h-4 w-4 text-blanco-gold-dark animate-sparkle [animation-delay:600ms]" />
      <Sparkles className="pointer-events-none absolute left-[18%] bottom-[18%] h-3.5 w-3.5 text-blanco-gold animate-sparkle [animation-delay:1200ms]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 min-h-screen grid lg:grid-cols-2 items-center gap-12 py-24 lg:py-0">
        {/* LEFT */}
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-blanco-gold/40 bg-white/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-blanco-cocoa backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-blanco-gold" />
            Est. 2011 · Wah Cantt
          </motion.span>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
            className="mt-5 flex items-center gap-4"
          >
            <BlancoMonogram size={64} className="drop-shadow-[0_0_18px_rgba(212,175,55,0.5)]" />
            <div className="leading-none">
              <h1 className="font-serif text-6xl sm:text-7xl lg:text-8xl text-blanco-cocoa">
                Blanco
              </h1>
              <span className="block text-gold-gradient font-serif text-3xl sm:text-4xl lg:text-5xl mt-1">
                Bake Shop
              </span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }}
            className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-blanco-cocoa/75"
          >
            Stone-milled flour, a thirty-six hour ferment, and ovens lit before dawn. We bake bread the slow way — the way that tastes like someone cared.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button
              onClick={() => navigate("shop")}
              className="group h-12 rounded-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light px-7 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-blanco-gold/30 transition hover:shadow-xl hover:shadow-blanco-gold/40"
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              Shop the Bakery
              <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("story")}
              className="h-12 rounded-full border-blanco-cocoa/30 bg-transparent px-7 text-sm font-semibold uppercase tracking-wider text-blanco-cocoa hover:bg-blanco-cocoa hover:text-blanco-cream"
            >
              Our Story
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-3 text-sm text-blanco-cocoa/70"
          >
            <Stars rating={5} />
            <span className="font-medium text-blanco-cocoa">4.9</span>
            <span>· 2,847 reviews</span>
            <span className="text-blanco-gold">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5 text-blanco-gold" />
              Baked at dawn
            </span>
          </motion.div>
        </div>

        {/* RIGHT — triple arch showcase */}
        <div className="relative z-10">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            <div className="pointer-events-none absolute -right-4 -top-4 sm:right-0 sm:top-0 z-20 size-32 rounded-full border-2 border-dashed border-blanco-gold/60 animate-spin-slow" />
            <div className="pointer-events-none absolute -right-2 -top-2 sm:right-2 sm:top-2 z-20 size-24 rounded-full border border-blanco-gold/30" />
            <div className="absolute left-1/2 -translate-x-1/2 -top-5 z-30 flex items-center gap-2 rounded-full bg-blanco-cocoa px-4 py-2 text-xs font-medium text-blanco-cream shadow-lg ring-1 ring-blanco-gold/40">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blanco-gold opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blanco-gold" />
              </span>
              Open now · 7am – 10pm
            </div>

            <div className="hidden sm:grid grid-cols-3 items-end gap-4 lg:gap-5">
              <Arch src="/hero-showcase.png" label="Showcase" className="h-64 lg:h-80" />
              <Arch src="/hero-shop.png" label="The Shopfront" featured className="h-80 lg:h-[26rem]" />
              <Arch src="/hero-cake.png" label="Celebration" className="h-64 lg:h-80" />
            </div>
            <div className="sm:hidden space-y-3">
              <Arch src="/hero-shop.png" label="The Shopfront" featured className="h-64" />
              <div className="grid grid-cols-2 gap-3">
                <Arch src="/hero-showcase.png" label="Showcase" className="h-40" />
                <Arch src="/hero-cake.png" label="Celebration" className="h-40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* SLIDE 2 — Hot Selling product */
function SlideHotSeller({ navigate, addItem }: SlideProps) {
  const product = React.useMemo(
    () => products.find((p) => p.bestSeller) ?? products[0],
    []
  );
  return (
    <div className="relative min-h-screen bg-blanco-cream overflow-hidden">
      <div className="pointer-events-none absolute inset-0 pattern-paper opacity-70" />
      <div className="pointer-events-none absolute inset-0 pattern-damask opacity-[0.05]" />
      {/* radial gold glow */}
      <div className="pointer-events-none absolute right-[10%] top-1/2 -translate-y-1/2 size-[36rem] rounded-full bg-blanco-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 min-h-screen grid lg:grid-cols-2 items-center gap-12 py-28 lg:py-0">
        {/* LEFT — product image */}
        <div className="relative z-10 order-2 lg:order-1">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-blanco-gold/12 blur-2xl" />
            <div className="relative">
              <div className="absolute -top-4 -left-4 z-20 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#c0504d] to-[#a83f3c] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                <Flame className="size-3.5" /> Today&apos;s hottest
              </div>
              <div className="arch-top-lg overflow-hidden border-2 border-blanco-gold/50 glow-gold">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[420px] sm:h-[500px] object-cover animate-ken-burns"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blanco-cocoa/30 via-transparent to-transparent" />
              </div>
              {/* floating price tag */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="absolute -bottom-5 -right-3 sm:-right-5 z-20 rounded-2xl bg-blanco-cocoa px-5 py-3 shadow-xl ring-1 ring-blanco-gold/40"
              >
                <span className="block text-[10px] uppercase tracking-wider text-blanco-gold/80">From</span>
                <span className="font-serif text-2xl text-gold-gradient">{formatPKR(product.price)}</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* RIGHT — details */}
        <div className="relative z-10 order-1 lg:order-2 text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-blanco-gold/40 bg-white/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-blanco-gold-dark backdrop-blur"
          >
            <Flame className="h-3.5 w-3.5" /> Hot off the bench
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
            className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-blanco-cocoa"
          >
            {product.name}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.26 }}
            className="mt-4 flex items-center gap-2 justify-center lg:justify-start"
          >
            <Stars rating={product.rating} />
            <span className="text-sm text-blanco-cocoa/60">{product.rating} · {product.reviewCount.toLocaleString()} reviews</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 }}
            className="mt-5 max-w-lg mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-blanco-cocoa/75"
          >
            {product.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center gap-3 justify-center lg:justify-start"
          >
            <Button
              onClick={() => { addItem({ id: product.id, name: product.name, price: product.price, image: product.image }); toast.success(`${product.name} added to bag`); }}
              className="group h-12 rounded-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light px-7 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-blanco-gold/30 transition hover:shadow-xl hover:shadow-blanco-gold/40"
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              Add to bag
              <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("product", { id: product.slug })}
              className="h-12 rounded-full border-blanco-cocoa/30 bg-transparent px-7 text-sm font-semibold uppercase tracking-wider text-blanco-cocoa hover:bg-blanco-cocoa hover:text-blanco-cream"
            >
              View details
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* SLIDE 3 — Custom Cake */
function SlideCustom({ navigate }: SlideProps) {
  return (
    <div className="relative min-h-screen bg-blanco-cocoa overflow-hidden">
      <div className="pointer-events-none absolute inset-0 pattern-damask opacity-[0.07]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 pattern-stripes-gold opacity-70" />
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[36rem] h-[36rem] rounded-full bg-blanco-gold/12 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 w-[32rem] h-[32rem] rounded-full bg-blanco-gold/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 min-h-screen grid lg:grid-cols-2 items-center gap-12 py-28 lg:py-0">
        {/* LEFT — copy */}
        <div className="relative z-10 text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-blanco-gold/45 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-blanco-gold-light backdrop-blur"
          >
            <Cake className="h-3.5 w-3.5" /> Design to order
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
            className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-gold-gradient"
          >
            Build your<br />dream cake
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }}
            className="mt-6 max-w-lg mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-blanco-cream/80"
          >
            Tiers, flavours, frostings, gold leaf and a hand-piped message — designed around your celebration and baked fresh with 72-hour lead time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.34 }}
            className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start"
          >
            {["1 to 4 tiers", "12 flavours", "Edible gold leaf", "Delivery available"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white/8 border border-blanco-gold/25 px-3 py-1.5 text-xs text-blanco-cream/85 backdrop-blur">
                <Check className="size-3 text-blanco-gold-light" /> {t}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.44 }}
            className="mt-9 flex flex-wrap items-center gap-3 justify-center lg:justify-start"
          >
            <Button
              onClick={() => navigate("custom")}
              className="group h-12 rounded-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light px-7 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-blanco-gold/40 transition hover:shadow-xl hover:shadow-blanco-gold/60"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Start your order
              <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("shop", { cat: "cake" })}
              className="h-12 rounded-full bg-white/5 backdrop-blur border-blanco-gold/55 text-blanco-cream hover:bg-blanco-gold/15 hover:border-blanco-gold px-7 text-sm font-semibold uppercase tracking-wider"
            >
              See ready cakes
            </Button>
          </motion.div>
        </div>

        {/* RIGHT — cake image */}
        <div className="relative z-10">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="pointer-events-none absolute -inset-8 rounded-full bg-blanco-gold/15 blur-3xl" />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.7 }}
              className="relative"
            >
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                <Sparkles className="size-3.5" /> Signature collection
              </div>
              <div className="arch-top-lg overflow-hidden border-2 border-blanco-gold/50 glow-gold">
                <img
                  src="/hero-cake.png"
                  alt="Custom celebration cake with gold leaf"
                  className="w-full h-[440px] sm:h-[520px] object-cover animate-ken-burns"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                className="absolute -bottom-5 left-3 sm:-left-5 z-20 rounded-2xl glass-white px-5 py-3 shadow-xl"
              >
                <span className="block text-[10px] uppercase tracking-wider text-blanco-cocoa/60">Starting at</span>
                <span className="font-serif text-2xl text-gold-gradient">Rs. 4,500</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* SLIDE 4 — Events & catering */
function SlideEvents({ navigate }: SlideProps) {
  return (
    <div className="relative min-h-screen bg-blanco-cream overflow-hidden">
      <div className="pointer-events-none absolute inset-0 pattern-paper opacity-70" />
      <div className="pointer-events-none absolute inset-0 pattern-damask opacity-[0.06]" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 w-[34rem] h-[34rem] rounded-full bg-blanco-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 min-h-screen grid lg:grid-cols-2 items-center gap-12 py-28 lg:py-0">
        {/* LEFT — image */}
        <div className="relative z-10 order-2 lg:order-1">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-blanco-gold/12 blur-2xl" />
            <div className="relative">
              <div className="absolute -top-4 -right-3 sm:-right-4 z-20 flex items-center gap-1.5 rounded-full bg-blanco-cocoa px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-blanco-gold shadow-lg ring-1 ring-blanco-gold/40">
                <PartyPopper className="size-3.5" /> Catering
              </div>
              <div className="arch-top-lg overflow-hidden border-2 border-blanco-gold/45 glow-gold">
                <img
                  src="/hero-showcase.png"
                  alt="Bakery showcase full of pastries for events"
                  className="w-full h-[420px] sm:h-[500px] object-cover animate-ken-burns"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="absolute -bottom-5 right-3 sm:-right-5 z-20 rounded-2xl bg-blanco-cocoa px-5 py-3 shadow-xl ring-1 ring-blanco-gold/40"
              >
                <span className="block text-[10px] uppercase tracking-wider text-blanco-gold/80">Serves</span>
                <span className="font-serif text-xl text-blanco-cream">10 – 500 guests</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* RIGHT — copy */}
        <div className="relative z-10 order-1 lg:order-2 text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-blanco-gold/40 bg-white/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-blanco-gold-dark backdrop-blur"
          >
            <CalendarHeart className="h-3.5 w-3.5" /> We handle events
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
            className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-blanco-cocoa"
          >
            Weddings,<br />
            <span className="text-gold-gradient">corporate &amp; parties</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }}
            className="mt-6 max-w-lg mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-blanco-cocoa/75"
          >
            From a tea-time pastry platter for ten to a five-tier wedding cake for five hundred — our bench handles the baking so you can handle the hosting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.34 }}
            className="mt-6 grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0"
          >
            {[
              { n: "500+", l: "Events catered" },
              { n: "48hr", l: "Lead time" },
              { n: "Wah Cantt", l: "& around" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-blanco-gold/20 bg-white/60 px-3 py-3 text-center backdrop-blur">
                <div className="font-serif text-xl text-blanco-gold-dark">{s.n}</div>
                <div className="text-[10px] uppercase tracking-wider text-blanco-cocoa/55 mt-0.5">{s.l}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.44 }}
            className="mt-9 flex flex-wrap items-center gap-3 justify-center lg:justify-start"
          >
            <Button
              onClick={() => navigate("contact")}
              className="group h-12 rounded-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light px-7 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-blanco-gold/30 transition hover:shadow-xl hover:shadow-blanco-gold/40"
            >
              <CalendarHeart className="mr-2 h-4 w-4" />
              Plan your event
              <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("shop")}
              className="h-12 rounded-full border-blanco-cocoa/30 bg-transparent px-7 text-sm font-semibold uppercase tracking-wider text-blanco-cocoa hover:bg-blanco-cocoa hover:text-blanco-cream"
            >
              Browse platters
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ── Main carousel ────────────────────────────────────────────── */

const SLIDE_LABELS = ["Welcome", "Hot Seller", "Custom Cakes", "Events"];

export function HeroCarousel() {
  const navigate = useRouter((s) => s.navigate);
  const addItem = useCart((s) => s.addItem);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = React.useState(1);
  const [paused, setPaused] = React.useState(false);
  const dragStartX = useRef<number | null>(null);

  const slides = [
    <SlideWelcome key="welcome" navigate={navigate} addItem={addItem} />,
    <SlideHotSeller key="hot" navigate={navigate} addItem={addItem} />,
    <SlideCustom key="custom" navigate={navigate} addItem={addItem} />,
    <SlideEvents key="events" navigate={navigate} addItem={addItem} />,
  ];

  const go = useCallback((next: number, direction?: number) => {
    const n = (next + slides.length) % slides.length;
    setDir(direction ?? (next > index ? 1 : -1));
    setIndex(n);
  }, [index, slides.length]);

  const nextSlide = useCallback(() => go(index + 1, 1), [go, index]);
  const prevSlide = useCallback(() => go(index - 1, -1), [go, index]);

  // auto-advance
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % slides.length);
    }, 6500);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  // keyboard nav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextSlide, prevSlide]);

  const onDragStart = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };
  const onDragEnd = (e: React.PointerEvent) => {
    if (dragStartX.current == null) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 50) {
      if (dx < 0) nextSlide(); else prevSlide();
    }
    dragStartX.current = null;
  };

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
  };

  return (
    <section
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Blanco Bake Shop highlights"
    >
      <div
        className="relative overflow-hidden touch-pan-y"
        onPointerDown={onDragStart}
        onPointerUp={onDragEnd}
        onPointerCancel={onDragEnd}
      >
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
            aria-roledescription="slide"
            aria-label={SLIDE_LABELS[index]}
          >
            {slides[index]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Side arrows (desktop) */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-40 size-11 items-center justify-center rounded-full glass-white border border-blanco-gold/30 text-blanco-cocoa shadow-lg hover:bg-blanco-gold/15 hover:border-blanco-gold transition-all"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-40 size-11 items-center justify-center rounded-full glass-white border border-blanco-gold/30 text-blanco-cocoa shadow-lg hover:bg-blanco-gold/15 hover:border-blanco-gold transition-all"
      >
        <ChevronRight className="size-5" />
      </button>

      {/* Dots / dashes */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2.5">
        {slides.map((_, i) => {
          const active = i === index;
          return (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}: ${SLIDE_LABELS[i]}`}
              className="group flex items-center"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-500",
                  active
                    ? "w-10 bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light shadow-[0_0_10px_rgba(212,175,55,0.6)]"
                    : "w-4 bg-blanco-cocoa/25 group-hover:bg-blanco-cocoa/45 group-hover:w-6"
                )}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default HeroCarousel;
