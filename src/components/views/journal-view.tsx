"use client";

import * as React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useRouter } from "@/lib/router/store";
import {
  Reveal,
  Stagger,
  staggerItem,
  Magnetic,
} from "@/components/blanco/motion";
import { SectionHeading } from "@/components/blanco/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { journalArticles } from "@/lib/data/journal";
import {
  ArrowRight,
  Clock,
  User,
  X,
  Mail,
  Sparkles,
  ArrowLeft,
} from "lucide-react";

const journalCategories = ["All", "Recipes", "Behind the Bench", "Stories", "Guides"];

const catOf = (a: any) => (a as any)?.category ?? "Stories";
const slugOf = (a: any) => (a as any)?.slug ?? (a as any)?.id ?? "";
const imgOf = (a: any) => (a as any)?.image ?? "/products/red-velvet-cake.png";
const titleOf = (a: any) => (a as any)?.title ?? "Untitled";
const excerptOf = (a: any) => (a as any)?.excerpt ?? "";
const readOf = (a: any) => (a as any)?.readMins ?? 5;
const dateOf = (a: any) => (a as any)?.date ?? "";
const authorOf = (a: any) => (a as any)?.author ?? "Blanco Bake Shop";
const roleOf = (a: any) => (a as any)?.authorRole ?? "";
const tagsOf = (a: any) => (a as any)?.tags ?? [];
const bodyOf = (a: any) => (a as any)?.body ?? [];

function renderBody(body: string[]) {
  return (body ?? []).map((para, idx) => (
    <p key={idx} className="mb-4 leading-relaxed text-blanco-cocoa/80">
      {para.split("**").map((chunk, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="text-blanco-gold-dark font-semibold">
            {chunk}
          </strong>
        ) : (
          <React.Fragment key={i}>{chunk}</React.Fragment>
        )
      )}
    </p>
  ));
}

function formatDate(d: string) {
  try {
    return new Date(d).toLocaleDateString("en-PK", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return d;
  }
}

export function JournalView({ initialSlug }: { initialSlug?: string }) {
  const router = useRouter() as any;
  const navigate = (view: string, params?: any) =>
    router?.navigate ? router.navigate(view, params) : undefined;

  const articles: any[] = (journalArticles as any[]) ?? [];
  const [selected, setSelected] = React.useState<string>(
    initialSlug ?? ""
  );
  const [category, setCategory] = React.useState<string>("All");
  const [email, setEmail] = React.useState("");
  const [subscribing, setSubscribing] = React.useState(false);

  // if initialSlug provided, find matching article
  const active = React.useMemo(() => {
    if (!selected) return null;
    return articles.find((a) => slugOf(a) === selected) ?? null;
  }, [selected, articles]);

  const filtered = React.useMemo(() => {
    if (category === "All") return articles;
    return articles.filter((a) => catOf(a) === category);
  }, [category, articles]);

  const featured = filtered[0] ?? null;
  const rest = filtered.slice(1);

  function openArticle(a: any) {
    setSelected(slugOf(a));
  }
  function closeArticle() {
    setSelected("");
  }

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email.");
      return;
    }
    setSubscribing(true);
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "journal" }),
      });
      toast.success("You're on the list! First dispatch arrives Friday.");
      setEmail("");
    } catch {
      toast.error("Could not subscribe. Please try again.");
    } finally {
      setSubscribing(false);
    }
  }

  return (
    <div className="min-h-screen bg-blanco-cream text-blanco-cocoa">
      {/* HEADER */}
      <section className="relative overflow-hidden bg-blanco-cocoa text-blanco-cream pattern-damask">
        <div className="absolute inset-0 bg-gradient-to-b from-blanco-cocoa/30 to-blanco-cocoa" />
        <div className="absolute -top-32 left-1/3 w-96 h-96 rounded-full bg-blanco-gold/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-blanco-gold">
              From the bench
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-3 mb-5 text-gold-gradient leading-tight">
              The Journal
            </h1>
            <p className="text-lg text-blanco-cream/80 max-w-2xl mx-auto">
              Recipes, behind-the-bench notes, customer stories, and the occasional guide to keeping your starter alive. Written by the people who bake your bread.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CATEGORY FILTERS */}
      <section className="py-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {journalCategories.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={
                  "px-5 py-2 rounded-full text-sm font-medium transition-all border " +
                  (active
                    ? "bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-blanco-cocoa border-transparent glow-gold"
                    : "bg-background text-blanco-cocoa/70 border-blanco-cocoa/15 hover:border-blanco-gold/50")
                }
              >
                {c}
              </button>
            );
          })}
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      {featured && (
        <section className="pb-12 max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <article className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center blanco-card p-4 lg:p-6">
              <button
                onClick={() => openArticle(featured)}
                className="arch-top overflow-hidden block w-full group"
              >
                <img
                  src={imgOf(featured)}
                  alt={titleOf(featured)}
                  className="w-full h-72 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
              <div className="p-4 lg:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Badge className="bg-blanco-gold/15 text-blanco-gold-dark border border-blanco-gold/30 rounded-full">
                    Featured · {catOf(featured)}
                  </Badge>
                </div>
                <h2 className="font-serif text-3xl lg:text-4xl text-blanco-cocoa mb-3 leading-tight">
                  {titleOf(featured)}
                </h2>
                <p className="text-blanco-cocoa/70 leading-relaxed mb-5">
                  {excerptOf(featured)}
                </p>
                <div className="flex items-center gap-4 text-xs text-blanco-cocoa/60 mb-6">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> {authorOf(featured)}
                    {roleOf(featured) && (
                      <span className="text-blanco-cocoa/40">· {roleOf(featured)}</span>
                    )}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {readOf(featured)} min read
                  </span>
                  <span>· {formatDate(dateOf(featured))}</span>
                </div>
                <Magnetic>
                  <Button
                    onClick={() => openArticle(featured)}
                    className="bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-blanco-cocoa hover:opacity-90 rounded-full px-6"
                  >
                    Read article <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Magnetic>
              </div>
            </article>
          </Reveal>
        </section>
      )}

      {/* GRID */}
      <section className="pb-20 max-w-7xl mx-auto px-5 sm:px-8">
        {rest.length > 0 && (
          <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((a) => (
              <motion.article
                key={slugOf(a)}
                variants={staggerItem as unknown as Variants}
                className="blanco-card overflow-hidden cursor-pointer group flex flex-col"
                onClick={() => openArticle(a)}
              >
                <div className="arch-top overflow-hidden">
                  <img
                    src={imgOf(a)}
                    alt={titleOf(a)}
                    className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <Badge className="self-start bg-blanco-gold/15 text-blanco-gold-dark border border-blanco-gold/30 rounded-full mb-3 text-xs">
                    {catOf(a)}
                  </Badge>
                  <h3 className="font-serif text-xl text-blanco-cocoa mb-2 leading-snug group-hover:text-blanco-gold-dark transition-colors">
                    {titleOf(a)}
                  </h3>
                  <p className="text-sm text-blanco-cocoa/65 leading-relaxed mb-4 flex-1">
                    {excerptOf(a)}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-blanco-cocoa/55 pt-3 border-t border-blanco-cocoa/10">
                    <span>{authorOf(a)}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {readOf(a)}m
                    </span>
                    <span>·</span>
                    <span>{formatDate(dateOf(a))}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </Stagger>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20 text-blanco-cocoa/50">
            No articles in this category yet — check back Friday.
          </div>
        )}
      </section>

      {/* NEWSLETTER */}
      <section className="py-20 bg-blanco-cocoa text-blanco-cream pattern-stripes-gold relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blanco-cocoa/60 via-transparent to-blanco-cocoa/60" />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <Sparkles className="w-8 h-8 mx-auto text-blanco-gold mb-4" />
            <h2 className="font-serif text-3xl lg:text-4xl text-blanco-cream mb-3">
              The Friday dispatch
            </h2>
            <p className="text-blanco-cream/70 mb-6">
              One letter, every Friday: the week's recipe, a bench note, and what's
              coming out of the oven. No spam, ever.
            </p>
            <form
              onSubmit={subscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blanco-cocoa/40" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="bg-blanco-cream text-blanco-cocoa border-blanco-gold/30 rounded-full h-12 pl-10"
                />
              </div>
              <Button
                type="submit"
                disabled={subscribing}
                className="bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-blanco-cocoa hover:opacity-90 rounded-full px-6 h-12"
              >
                {subscribing ? "Subscribing…" : "Subscribe"}
              </Button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* ===== READER MODAL ===== */}
      {active && (
        <div
          className="fixed inset-0 z-50 bg-blanco-cocoa/80 backdrop-blur-md flex items-start sm:items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={closeArticle}
        >
          <div
            className="relative bg-blanco-cream rounded-3xl max-w-2xl w-full my-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeArticle}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-blanco-cocoa/10 hover:bg-blanco-cocoa/20 flex items-center justify-center transition-colors"
              aria-label="Close article"
            >
              <X className="w-5 h-5 text-blanco-cocoa" />
            </button>

            <div className="arch-top-lg overflow-hidden rounded-t-3xl">
              <img
                src={imgOf(active)}
                alt={titleOf(active)}
                className="w-full h-56 sm:h-72 object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
              <Badge className="bg-blanco-gold/15 text-blanco-gold-dark border border-blanco-gold/30 rounded-full mb-4">
                {catOf(active)}
              </Badge>
              <h2 className="font-serif text-3xl lg:text-4xl text-blanco-cocoa mb-4 leading-tight">
                {titleOf(active)}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-xs text-blanco-cocoa/60 mb-6 pb-6 border-b border-blanco-cocoa/10">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> {authorOf(active)}
                  {roleOf(active) && (
                    <span className="text-blanco-cocoa/40">· {roleOf(active)}</span>
                  )}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {readOf(active)} min read
                </span>
                <span>· {formatDate(dateOf(active))}</span>
              </div>

              <div className="text-base">
                {renderBody(bodyOf(active))}
              </div>

              {tagsOf(active).length > 0 && (
                <div className="mt-6 pt-6 border-t border-blanco-cocoa/10 flex flex-wrap gap-2">
                  {tagsOf(active).map((t: string, i: number) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-blanco-cocoa/5 text-blanco-cocoa/70"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 sm:p-6 border-t border-blanco-cocoa/10 flex items-center justify-between">
              <Button
                onClick={closeArticle}
                variant="ghost"
                className="text-blanco-cocoa hover:bg-blanco-cocoa/5 rounded-full"
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to journal
              </Button>
              <Button
                onClick={() => navigate("shop")}
                variant="outline"
                className="border-blanco-cocoa/20 text-blanco-cocoa hover:bg-blanco-cocoa/5 rounded-full"
              >
                Browse the shop
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default JournalView;
