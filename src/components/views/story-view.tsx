"use client";

import * as React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useRouter } from "@/lib/router/store";
import {
  Reveal,
  Stagger,
  staggerItem,
  Counter,
  Magnetic,
} from "@/components/blanco/motion";
import { SectionHeading } from "@/components/blanco/section-heading";
import { BlancoMonogram } from "@/components/blanco/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/lib/data/site";
import { processSteps } from "@/lib/data/home";
import {
  Sparkles,
  Hammer,
  ShieldCheck,
  Users,
  Leaf,
  Quote,
  ArrowRight,
  GraduationCap,
  ShoppingBag,
} from "lucide-react";

const milestones = [
  {
    year: "2011",
    title: "The First Loaf",
    body: "Blanco opens its doors in Wah Cantt with a single stone hearth and a hand-written chalkboard menu. Twelve loaves sold on day one — every one of them carried home by hand.",
  },
  {
    year: "2015",
    title: "Stone Mill Installed",
    body: "We begin milling our own whole-wheat flour on-site, weekly. The smell of toasted grain becomes a neighbourhood signature, and our sourdough gains a depth no bagged flour can match.",
  },
  {
    year: "2018",
    title: "The New Bench",
    body: "A purpose-built laminating room and a 40-tray proofer let us launch the croissant and viennoiserie programme. Margherita, our head pastry chef, joins from Lahore.",
  },
  {
    year: "2021",
    title: "Baking School Opens",
    body: "Our first hands-on class — Sourdough Fundamentals — sells out in 90 minutes. Six workshops now run every month, taught at the same bench where the bread is made.",
  },
  {
    year: "2025",
    title: "48,000 Customers & Counting",
    body: "A community grown one warm loaf at a time. We thank you, Wah Cantt — for the early mornings, the weekend queues, and the trust. The bench is just getting started.",
  },
];

const values = [
  {
    icon: Hammer,
    title: "Craft",
    body: "Every dough is shaped by hand. We measure by feel, fold by patience, and bake by ear — not by timer. The difference is in the crumb.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    body: "Real butter, single-origin chocolate, stone-milled grain. No improvers, no shortcuts, no compromises. Read the label — it reads like a pantry.",
  },
  {
    icon: Users,
    title: "Community",
    body: "We hire locally, teach generously, and keep the kettle on. The shop is yours as much as ours — drop in for a slice and a story.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    body: "Composted grain, returnable baskets, and a solar-assisted oven. The next loaf should cost the earth less, not more.",
  },
];

const statValue = (s: any) => Number((s as any)?.value ?? (s as any)?.number ?? 0);
const statLabel = (s: any) => (s as any)?.label ?? (s as any)?.name ?? "";
const statSuffix = (s: any) => (s as any)?.suffix ?? "";
const statIcon = (s: any) => (s as any)?.icon as React.ComponentType<{ className?: string }> | undefined;

const psStep = (p: any) => (p as any)?.step ?? (p as any)?.number ?? "";
const psTitle = (p: any) => (p as any)?.title ?? (p as any)?.name ?? "";
const psDesc = (p: any) => (p as any)?.description ?? (p as any)?.desc ?? (p as any)?.text ?? "";
const psIcon = (p: any) => (p as any)?.icon as React.ComponentType<{ className?: string }> | undefined;

export function StoryView() {
  const router = useRouter() as any;
  const navigate = (view: string, params?: any) =>
    router?.navigate ? router.navigate(view, params) : undefined;

  return (
    <div className="min-h-screen bg-blanco-cream text-blanco-cocoa">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-blanco-cocoa text-blanco-cream pattern-damask">
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-blanco-cocoa/40 via-blanco-cocoa/60 to-blanco-cocoa" />
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blanco-gold/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-32 w-[28rem] h-[28rem] rounded-full bg-blanco-gold/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal>
            <div className="flex items-center gap-3 mb-6">
              <BlancoMonogram className="w-14 h-14" />
              <span className="text-xs uppercase tracking-[0.3em] text-blanco-gold">
                Est. 2011 · Wah Cantt
              </span>
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mb-6 text-gold-gradient">
              Our Story
            </h1>
            <p className="text-lg sm:text-xl text-blanco-cream/80 leading-relaxed max-w-xl">
              What began as a single stone hearth and a chalkboard menu has grown — slowly, deliberately — into a neighbourhood institution. Fourteen years on, we still mill our own flour, still shape every loaf by hand, and still believe that good bread is a daily act of care.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Button
                  onClick={() => navigate("shop")}
                  className="bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-blanco-cocoa hover:opacity-90 rounded-full px-6"
                >
                  Taste the difference <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Magnetic>
              <Button
                variant="outline"
                onClick={() => navigate("classes")}
                className="bg-white/5 backdrop-blur border-blanco-gold/55 text-blanco-cream hover:bg-blanco-gold/15 hover:border-blanco-gold rounded-full px-6"
              >
                Take a class
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-blanco-gold/10 blur-3xl" />
              <div className="relative arch-top-lg overflow-hidden glow-gold mx-auto max-w-md border-2 border-blanco-gold/30">
                <img
                  src="/hero-showcase.png"
                  alt="Blanco bakery showcase"
                  className="w-full h-[480px] object-cover animate-ken-burns"
                />
                <div className="absolute bottom-4 left-4 right-4 glass-white rounded-xl px-4 py-3 flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-blanco-gold-dark" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-blanco-cocoa/60">Today's bench</div>
                    <div className="text-sm font-serif text-blanco-cocoa">Sourdough · Croissant · Sourdough rye</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== TIMELINE ===== */}
      <section className="py-28 max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Milestones"
          title="Fourteen years, one bench"
          subtitle="A few moments that shaped the shop."
          align="center"
        />

        <div className="relative mt-16">
          {/* central line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-blanco-gold/50 to-transparent" />

          <Stagger className="space-y-12 lg:space-y-16">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div key={m.year} variants={staggerItem as unknown as Variants}>
                  <div className="relative grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
                    {/* dot */}
                    <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-blanco-gold ring-4 ring-blanco-cream shadow-[0_0_24px_rgba(212,175,55,0.65)] z-10" />
                    {/* content */}
                    <div
                      className={
                        "blanco-card p-6 lg:p-8 " +
                        (isLeft
                          ? "lg:pr-16 lg:text-right lg:mr-8"
                          : "lg:pl-16 lg:ml-8 lg:col-start-2")
                      }
                    >
                      <div className="text-4xl font-serif text-gold-gradient mb-2">
                        {m.year}
                      </div>
                      <h3 className="text-2xl font-serif text-blanco-cocoa mb-3">
                        {m.title}
                      </h3>
                      <p className="text-blanco-cocoa/70 leading-relaxed">
                        {m.body}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </Stagger>
        </div>
      </section>

      <div className="ornament-divider max-w-4xl mx-auto" />

      {/* ===== THE BAKER ===== */}
      <section className="py-24 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[3rem] bg-blanco-gold/10 blur-2xl" />
              <div className="relative arch-top-lg overflow-hidden glow-gold border-2 border-blanco-gold/30">
                <img
                  src="/products/sourdough.png"
                  alt="Aun Blanco, Head Baker"
                  className="w-full h-[520px] object-cover"
                />
              </div>
              <Badge className="absolute bottom-5 left-5 bg-blanco-cocoa text-blanco-cream border-blanco-gold/40 rounded-full px-4 py-2">
                Head Baker & Founder
              </Badge>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <span className="text-xs uppercase tracking-[0.3em] text-blanco-gold">
              Meet the baker
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl mt-3 mb-6 text-blanco-cocoa">
              Aun Blanco
            </h2>
            <p className="text-blanco-cocoa/75 leading-relaxed mb-4">
              Trained in Lahore and Copenhagen, Aun returned home in 2011 with a single conviction: that the wheat grown an hour from Wah Cantt could make bread as good as any in the world. He built the first hearth himself, milled the first flour on a borrowed stone, and slept on the bakery floor for the first six months.
            </p>
            <p className="text-blanco-cocoa/75 leading-relaxed mb-8">
              Today he still opens the shop at 4 a.m., still scores every sourdough by hand, and still teaches the introductory class every other Saturday. The bench has grown — the philosophy hasn't.
            </p>
            <div className="relative pl-6 border-l-2 border-blanco-gold/50">
              <Quote className="w-8 h-8 text-blanco-gold mb-2" />
              <p className="font-serif text-xl lg:text-2xl italic text-blanco-cocoa leading-snug">
                "Bread is the slowest art. You cannot rush a levain, and you cannot rush a neighbourhood."
              </p>
              <p className="mt-3 text-sm text-blanco-cocoa/60">— Aun Blanco, Founder</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-20 bg-blanco-cocoa text-blanco-cream pattern-stripes-gold relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blanco-cocoa/60 via-transparent to-blanco-cocoa/60" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {(siteConfig?.stats ?? []).map((s: any, i: number) => {
              const Icon = statIcon(s) || Sparkles;
              return (
                <motion.div key={i} variants={staggerItem as unknown as Variants} className="text-center">
                  <div className="w-12 h-12 mx-auto rounded-full bg-blanco-gold/15 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-blanco-gold" />
                  </div>
                  <div className="text-4xl lg:text-5xl font-serif text-gold-gradient">
                    <Counter to={statValue(s)} suffix={statSuffix(s)} />
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.2em] text-blanco-cream/70">
                    {statLabel(s)}
                  </div>
                </motion.div>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="py-28 max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="How we work"
          title="The Blanco process"
          subtitle="From grain to gather — four steps, every day."
          align="center"
        />
        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {(processSteps ?? []).map((p: any, i: number) => {
            const Icon = psIcon(p) || Sparkles;
            return (
              <motion.div key={i} variants={staggerItem as unknown as Variants} className="blanco-card p-6 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-blanco-gold/15 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blanco-gold-dark" />
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-blanco-gold mb-2">
                  {psStep(p) || `0${i + 1}`}
                </div>
                <h3 className="font-serif text-xl text-blanco-cocoa mb-2">
                  {psTitle(p)}
                </h3>
                <p className="text-sm text-blanco-cocoa/70 leading-relaxed">
                  {psDesc(p)}
                </p>
              </motion.div>
            );
          })}
        </Stagger>
      </section>

      {/* ===== VALUES ===== */}
      <section className="py-28 bg-blanco-cocoa text-blanco-cream pattern-damask relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blanco-cocoa/40 via-transparent to-blanco-cocoa/60" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[0.3em] text-blanco-gold">
                What we stand for
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl mt-3 text-blanco-cream">
                Our values
              </h2>
            </div>
          </Reveal>
          <Stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={i}
                  variants={staggerItem as unknown as Variants}
                  className="glass rounded-2xl p-6 border border-blanco-gold/20 hover:border-blanco-gold/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-blanco-gold/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-blanco-gold" />
                  </div>
                  <h3 className="font-serif text-xl text-blanco-cream mb-2">
                    {v.title}
                  </h3>
                  <p className="text-sm text-blanco-cream/70 leading-relaxed">
                    {v.body}
                  </p>
                </motion.div>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-28 max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blanco-gold-dark via-blanco-gold to-blanco-gold-light p-12 lg:p-16 text-center">
            <div className="absolute inset-0 pattern-damask opacity-30" />
            <div className="relative">
              <h2 className="font-serif text-4xl lg:text-5xl text-blanco-cocoa mb-4">
                Taste the difference
              </h2>
              <p className="text-blanco-cocoa/80 max-w-xl mx-auto mb-8 text-lg">
                Visit the bench, take a class, or simply stop in for a warm loaf and a slow coffee. We saved you a seat.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Magnetic>
                  <Button
                    onClick={() => navigate("shop")}
                    className="bg-blanco-cocoa text-blanco-cream hover:bg-blanco-cocoa/90 rounded-full px-6"
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" /> Browse the shop
                  </Button>
                </Magnetic>
                <Button
                  onClick={() => navigate("classes")}
                  variant="outline"
                  className="border-blanco-cocoa/40 text-blanco-cocoa hover:bg-blanco-cocoa/10 rounded-full px-6"
                >
                  <GraduationCap className="w-4 h-4 mr-2" /> Take a class
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export default StoryView;
