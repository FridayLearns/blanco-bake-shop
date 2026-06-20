"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRouter } from "@/lib/router/store";
import { useCart } from "@/lib/cart-store";
import { useWishlist } from "@/lib/wishlist-store";
import {
  Reveal,
  Stagger,
  staggerItem,
  Counter,
  Magnetic,
} from "@/components/blanco/motion";
import { SectionHeading } from "@/components/blanco/section-heading";
import { BlancoMonogram } from "@/components/blanco/logo";
import { HeroCarousel } from "@/components/sections/hero-carousel";
import { products } from "@/lib/data/products";
import { siteConfig } from "@/lib/data/site";
import {
  testimonials,
  faqs,
  processSteps,
  collections,
  instagramFeed,
} from "@/lib/data/home";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Star,
  ArrowRight,
  Sparkles,
  Wheat,
  Clock,
  Hand,
  Flame,
  Heart,
  ShoppingBag,
  MapPin,
  Quote,
  Instagram,
  Send,
  Check,
  type LucideIcon,
} from "lucide-react";

const formatPKR = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

const iconMap: Record<string, LucideIcon> = {
  Wheat,
  Clock,
  Hand,
  Flame,
};

function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`} aria-label={`${rating} stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < Math.round(rating)
              ? "fill-blanco-gold text-blanco-gold"
              : "fill-blanco-gold/15 text-blanco-gold/30"
          }`}
        />
      ))}
    </div>
  );
}

export function HomeView() {
  const navigate = useRouter((s) => s.navigate);
  const addItem = useCart((s) => s.addItem);
  const wishlistToggle = useWishlist((s) => s.toggle);
  const wishlistHas = useWishlist((s) => s.has);

  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const bestSellers = React.useMemo(
    () => products.filter((p) => p.bestSeller).slice(0, 4),
    []
  );

  const handleAddToCart = (p: (typeof products)[number]) => {
    addItem({ id: p.id, name: p.name, price: p.price, image: p.image });
    toast.success(`${p.name} added to bag`);
  };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("failed");
      toast.success("You're on the list — welcome to Blanco!");
      setEmail("");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      {/* ─────────────────────────────── 1. HERO CAROUSEL ─────────────────────────────── */}
      <HeroCarousel />

      {/* ───────────────────────── 2. TRUST MARQUEE ───────────────────────── */}
      <section className="relative overflow-hidden bg-blanco-cocoa py-3">
        <div className="flex w-max animate-marquee items-center whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
              {[
                "Stone-milled flour",
                "36-hour ferment",
                "Baked at dawn",
                "No preservatives",
                "Same-day delivery",
                "★ 4.9 rated",
              ].map((item) => (
                <React.Fragment key={`${dup}-${item}`}>
                  <span className="px-6 font-display text-sm uppercase tracking-[0.22em] text-blanco-cream/90">
                    {item}
                  </span>
                  <span className="size-1.5 rotate-45 bg-blanco-gold" />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────── 3. FEATURED COLLECTIONS ─────────────────────── */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Explore the counter"
            title={
              <>
                The <span className="text-gold-gradient">Collections</span>
              </>
            }
            subtitle="Four corners of the bakery, each with its own ritual."
            align="center"
          />

          <Stagger className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {collections.map((c) => (
              <motion.div key={c.id} variants={staggerItem}>
                <button
                  onClick={() => navigate("shop")}
                  className="group block w-full overflow-hidden rounded-2xl blanco-card p-3 text-left transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative overflow-hidden arch-top">
                    <img
                      src={c.image}
                      alt={c.title}
                      className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blanco-cocoa/40 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                  </div>
                  <div className="px-1 pb-1 pt-3">
                    <h3 className="font-serif text-lg text-blanco-cocoa">
                      {c.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-blanco-cocoa/55">
                      {c.count} items · {c.category}
                    </p>
                  </div>
                </button>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ─────────────────────────── 4. BEST SELLERS ─────────────────────────── */}
      <section className="relative py-20 bg-gradient-to-b from-transparent to-blanco-cream-deep/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Loved daily"
            title={
              <>
                Best <span className="text-gold-gradient">Sellers</span>
              </>
            }
            subtitle="The loaves and treats that fly off the bench."
            align="center"
          />

          <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {bestSellers.map((p, idx) => (
              <Reveal key={p.id} delay={idx * 80}>
                <div className="flex h-full flex-col blanco-card p-4">
                  <div className="relative overflow-hidden arch-top">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="mb-3 aspect-square w-full object-cover"
                    />
                    <button
                      onClick={() => {
                        wishlistToggle({ id: p.id, name: p.name, price: p.price, image: p.image, slug: p.slug });
                        toast.success(
                          wishlistHas(p.id)
                            ? "Removed from wishlist"
                            : "Saved to wishlist"
                        );
                      }}
                      aria-label="Toggle wishlist"
                      className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full bg-white/90 text-blanco-cocoa shadow backdrop-blur transition hover:bg-white"
                    >
                      <Heart
                        className={`h-4 w-4 transition ${
                          wishlistHas(p.id)
                            ? "fill-blanco-gold text-blanco-gold"
                            : "text-blanco-cocoa"
                        }`}
                      />
                    </button>
                    {p.oldPrice && (
                      <span className="absolute left-2 top-2 rounded-full bg-blanco-cocoa px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-blanco-cream">
                        Save {formatPKR(p.oldPrice - p.price)}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-base text-blanco-cocoa">
                    {p.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-2">
                    <Stars rating={p.rating} />
                    <span className="text-xs text-blanco-cocoa/55">
                      ({p.reviewCount})
                    </span>
                  </div>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-serif text-lg text-blanco-cocoa">
                      {formatPKR(p.price)}
                    </span>
                    {p.oldPrice && (
                      <span className="text-sm text-blanco-cocoa/40 line-through">
                        {formatPKR(p.oldPrice)}
                      </span>
                    )}
                  </div>

                  <Button
                    onClick={() => handleAddToCart(p)}
                    className="mt-3 w-full h-10 rounded-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-blanco-gold/30 transition hover:shadow-lg hover:shadow-blanco-gold/40"
                  >
                    <ShoppingBag className="mr-1.5 h-3.5 w-3.5" />
                    Add to Bag
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Magnetic>
              <Button
                onClick={() => navigate("shop")}
                variant="outline"
                className="h-12 rounded-full border-blanco-cocoa/30 px-7 text-sm font-semibold uppercase tracking-wider text-blanco-cocoa hover:bg-blanco-cocoa hover:text-blanco-cream"
              >
                View all products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* ─────────────────────────── 5. STORY TEASER ─────────────────────────── */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* LEFT — cocoa card */}
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl blanco-card-cocoa p-8 sm:p-10 text-blanco-cream">
                <div className="pointer-events-none absolute inset-0 pattern-damask opacity-10" />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-blanco-gold">
                    <Sparkles className="h-3.5 w-3.5" />
                    Our craft
                  </span>
                  <h3 className="mt-4 font-serif text-4xl sm:text-5xl leading-tight">
                    Flour, water, salt, time.
                  </h3>
                  <p className="mt-5 max-w-md text-blanco-cream/75 leading-relaxed">
                    We stone-mill our flour each morning and let the dough
                    breathe for thirty-six hours before it ever meets the oven.
                    It's a patience game we've played since 2011 — and you can
                    taste every hour of it.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {siteConfig.stats.map((s) => (
                      <div key={s.label}>
                        <div className="font-serif text-3xl sm:text-4xl text-blanco-gold">
                          <Counter to={s.value} suffix={s.suffix} />
                        </div>
                        <div className="mt-1 text-xs uppercase tracking-wider text-blanco-cream/60">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => navigate("story")}
                    className="mt-8 h-11 rounded-full border border-blanco-gold/50 bg-transparent px-6 text-xs font-semibold uppercase tracking-wider text-blanco-gold hover:bg-blanco-gold hover:text-white"
                  >
                    Read our story
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Reveal>

            {/* RIGHT — image stack */}
            <Reveal delay={120}>
              <div className="relative">
                <div className="overflow-hidden arch-top rounded-3xl">
                  <img
                    src="/hero-showcase.png"
                    alt="Bakery showcase"
                    className="aspect-[4/5] w-full object-cover animate-ken-burns"
                  />
                </div>
                <img
                  src="/products/sourdough.png"
                  alt="Sourdough loaf"
                  className="absolute -bottom-6 -left-6 hidden sm:block w-40 lg:w-48 aspect-square object-cover rounded-2xl border-4 border-blanco-cream shadow-xl"
                />
                <div className="absolute -top-4 -right-4 flex size-24 flex-col items-center justify-center rounded-full bg-blanco-gold text-white shadow-xl animate-float">
                  <span className="font-serif text-3xl leading-none">14</span>
                  <span className="mt-1 text-[10px] uppercase tracking-widest">
                    years
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────────── 6. PROCESS STRIP ─────────────────────────── */}
      <section className="relative py-20 bg-blanco-cream-deep/30">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="From grain to loaf"
            title={
              <>
                How we <span className="text-gold-gradient">bake</span>
              </>
            }
            subtitle="Four steps, repeated every single day."
            align="center"
          />

          <div className="relative mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {/* connecting dotted line on lg */}
            <div className="pointer-events-none absolute left-0 right-0 top-9 hidden lg:block">
              <div className="mx-auto h-px w-[78%] border-t-2 border-dashed border-blanco-gold/40" />
            </div>

            {processSteps.map((step, idx) => {
              const Icon = iconMap[step.icon] ?? Wheat;
              return (
                <Reveal key={step.num} delay={idx * 90}>
                  <div className="relative flex flex-col items-center text-center">
                    <div className="relative z-10 flex size-18 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-blanco-gold/20">
                      <div className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <span className="mt-4 font-mono text-xs tracking-widest text-blanco-gold">
                      {step.num}
                    </span>
                    <h3 className="mt-1 font-serif text-lg text-blanco-cocoa">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[14rem] text-sm leading-relaxed text-blanco-cocoa/65">
                      {step.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────── 7. WHY US / FEATURES ─────────────────────────── */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="The Blanco difference"
            title={
              <>
                Why <span className="text-gold-gradient">Blanco</span>
              </>
            }
            subtitle="A few things we'll never compromise on."
            align="center"
          />

          <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {siteConfig.features.map((f, idx) => {
              const Icon = iconMap[f.icon] ?? Wheat;
              return (
                <Reveal key={f.title} delay={idx * 80}>
                  <div className="h-full rounded-2xl border border-blanco-gold/20 bg-white p-6 transition hover:border-blanco-gold/50 hover:shadow-lg">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-blanco-gold/10 text-blanco-gold-dark">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg text-blanco-cocoa">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-blanco-cocoa/65">
                      {f.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────── 8. REVIEWS PREVIEW ─────────────────────────── */}
      <section className="relative overflow-hidden bg-blanco-cocoa py-20 text-blanco-cream">
        <div className="pointer-events-none absolute inset-0 pattern-damask opacity-5" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Loved by Wah Cantt"
            title={
              <>
                What people <span className="text-gold-gradient">say</span>
              </>
            }
            subtitle="Real words from real regulars."
            align="center"
            light
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, idx) => (
              <Reveal key={t.id} delay={idx * 90}>
                <figure className="flex h-full flex-col rounded-2xl border border-blanco-gold/20 bg-white/5 p-6 backdrop-blur-sm">
                  <Quote className="h-8 w-8 text-blanco-gold" />
                  <Stars rating={t.rating} className="mt-3" />
                  <blockquote className="mt-3 flex-1 text-blanco-cream/85 italic leading-relaxed">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-5 border-t border-blanco-gold/15 pt-4">
                    <div className="font-serif text-base text-blanco-cream">
                      {t.name}
                    </div>
                    <div className="mt-0.5 text-xs text-blanco-cream/60">
                      {t.role} · {t.location}
                    </div>
                    <span className="mt-2 inline-block rounded-full border border-blanco-gold/30 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-blanco-gold">
                      {t.product}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────── 9. INSTAGRAM GRID ─────────────────────────── */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="@blancobakeshop"
            title={
              <>
                Follow the <span className="text-gold-gradient">bake</span>
              </>
            }
            subtitle="Behind-the-bench moments, fresh daily."
            align="center"
          />

          <div className="mt-12 grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-6">
            {instagramFeed.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 60}>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="group relative block aspect-square overflow-hidden rounded-xl"
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-blanco-cocoa/60 opacity-0 transition duration-300 group-hover:opacity-100 text-blanco-cream">
                    <Heart className="h-5 w-5 fill-blanco-gold text-blanco-gold" />
                    <span className="mt-1.5 text-sm font-semibold">
                      {post.likes.toLocaleString()}
                    </span>
                    <span className="mt-1 px-2 text-center text-[10px] leading-tight text-blanco-cream/80 line-clamp-2">
                      {post.caption}
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────── 10. CLASSES TEASER ─────────────────────────── */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl blanco-card-cocoa p-8 sm:p-12 text-blanco-cream">
              <div className="pointer-events-none absolute inset-0 pattern-damask opacity-10" />
              <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-blanco-gold">
                    <Sparkles className="h-3.5 w-3.5" />
                    Bake with us
                  </span>
                  <h3 className="mt-4 font-serif text-3xl sm:text-4xl leading-tight">
                    Hands-on baking classes at the bench
                  </h3>
                  <p className="mt-4 max-w-xl text-blanco-cream/75 leading-relaxed">
                    Roll up your sleeves and learn the craft from our bakers —
                    small groups, real dough, and a loaf to take home.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Sourdough", "Croissant", "Cakes"].map((p) => (
                      <span
                        key={p}
                        className="inline-flex items-center gap-1.5 rounded-full border border-blanco-gold/30 bg-white/5 px-3 py-1.5 text-xs font-medium text-blanco-cream"
                      >
                        <Check className="h-3 w-3 text-blanco-gold" />
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative flex flex-col items-stretch gap-3">
                  <div className="absolute -right-2 -top-3 z-10 rounded-full bg-blanco-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow">
                    From Rs. 3,500
                  </div>
                  <Magnetic>
                    <Button
                      onClick={() => navigate("classes")}
                      className="h-12 rounded-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light px-7 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-blanco-gold/30"
                    >
                      Browse classes
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Magnetic>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────────── 11. NEWSLETTER ─────────────────────────── */}
      <section className="relative py-20 bg-blanco-cream-deep/40">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border-2 border-blanco-gold/40 bg-white p-8 text-center sm:p-10">
              <div className="pointer-events-none absolute inset-0 pattern-dots opacity-40" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-blanco-gold-dark">
                  <Send className="h-3.5 w-3.5" />
                  The Blanco Letter
                </span>
                <h3 className="mt-4 font-serif text-3xl sm:text-4xl text-blanco-cocoa">
                  Fresh bakes in your inbox
                </h3>
                <p className="mx-auto mt-3 max-w-md text-blanco-cocoa/65 leading-relaxed">
                  Seasonal menus, new loaves, and the occasional secret recipe —
                  once a fortnight, never more.
                </p>

                <form
                  onSubmit={handleNewsletter}
                  className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
                >
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-12 rounded-full border-blanco-gold/30 bg-white px-5 text-blanco-cocoa placeholder:text-blanco-cocoa/40"
                  />
                  <Button
                    type="submit"
                    disabled={loading}
                    className="h-12 rounded-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light px-7 text-sm font-semibold uppercase tracking-wider text-white shadow-md shadow-blanco-gold/30 disabled:opacity-60"
                  >
                    {loading ? "Subscribing…" : "Subscribe"}
                  </Button>
                </form>
                <p className="mt-3 text-xs text-blanco-cocoa/50">
                  No spam. Unsubscribe anytime.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────────── 12. FAQ ─────────────────────────── */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Good to know"
            title={
              <>
                Frequently <span className="text-gold-gradient">asked</span>
              </>
            }
            subtitle="Everything you wanted to know before your first loaf."
            align="center"
          />

          <div className="mx-auto mt-12 max-w-3xl">
            <Accordion type="single" collapsible className="w-full">
              {faqs.slice(0, 6).map((f, idx) => (
                <AccordionItem
                  key={idx}
                  value={`faq-${idx}`}
                  className="border-b border-blanco-gold/15"
                >
                  <AccordionTrigger className="py-5 text-left font-serif text-lg text-blanco-cocoa hover:text-blanco-gold-dark hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-blanco-cocoa/70 leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 text-center">
              <button
                onClick={() => navigate("contact")}
                className="inline-flex items-center gap-2 text-sm font-medium text-blanco-cocoa link-underline"
              >
                Still curious? Contact us
                <ArrowRight className="h-4 w-4 text-blanco-gold" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ───────────────────────────── helpers ───────────────────────────── */

function ArchedImage({
  src,
  label,
  featured = false,
  className = "",
}: {
  src: string;
  label: string;
  featured?: boolean;
  className?: string;
}) {
  return (
    <div className="relative">
      <div className="relative h-full overflow-hidden arch-top-lg rounded-b-2xl rounded-t-[999px] ring-2 ring-blanco-gold/50 shadow-xl">
        <img
          src={src}
          alt={label}
          className={`h-full w-full object-cover animate-ken-burns ${className}`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blanco-cocoa/30 via-transparent to-transparent" />
      </div>
      <div className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2">
        <div className="flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-blanco-cocoa shadow backdrop-blur">
          <span className="size-1.5 rounded-full bg-blanco-gold" />
          {label}
        </div>
      </div>
      {featured && (
        <div className="absolute -top-2 left-1/2 z-20 h-1.5 w-16 -translate-x-1/2 rounded-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light" />
      )}
    </div>
  );
}

export default HomeView;
