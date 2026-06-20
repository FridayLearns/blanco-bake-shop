"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Instagram, Facebook, MapPin, Phone, Mail, Clock, ArrowRight,
  Send, Heart, Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BlancoMonogram, BlancoWordmark } from "@/components/blanco/logo";
import { useRouter, type ViewId } from "@/lib/router/store";
import { siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const formatPKR = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

interface FooterLink {
  label: string;
  view: ViewId;
  params?: Record<string, string>;
}

const EXPLORE: FooterLink[] = [
  { label: "Home", view: "home" },
  { label: "Shop the Bakery", view: "shop" },
  { label: "Our Story", view: "story" },
  { label: "Custom Cakes", view: "custom" },
  { label: "Journal", view: "journal" },
  { label: "Baking Classes", view: "classes" },
  { label: "Contact & Visit", view: "contact" },
];

const SOCIALS = [
  { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: Send, href: siteConfig.social.tiktok, label: "TikTok" },
  { icon: Mail, href: siteConfig.contact.emailHref, label: "Email" },
];

export function SiteFooter() {
  const navigate = useRouter((s) => s.navigate);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        toast.success("Welcome to the table! Check your inbox for a treat.");
        setEmail("");
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="mt-auto relative overflow-hidden bg-gradient-to-br from-blanco-cocoa via-[#3D2E22] to-blanco-espresso text-blanco-cream">
      {/* Gold gradient top hairline */}
      <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-blanco-gold to-transparent" />
      {/* Texture overlay */}
      <div className="pointer-events-none absolute inset-0 pattern-damask opacity-[0.06]" />
      <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-blanco-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-blanco-gold/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Newsletter band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-6 items-center py-10 border-b border-blanco-gold/20"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="size-4 text-blanco-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-blanco-gold">
                The Blanco Letter
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-blanco-cream leading-tight">
              Fresh bakes, seasonal menus & class dates — in your inbox.
            </h3>
            <p className="text-sm text-blanco-cream/60 mt-2">
              One letter a fortnight. No spam, just sourdough.
            </p>
          </div>
          <form onSubmit={onSubscribe} className="flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="flex-1 h-12 rounded-xl bg-white/8 border-blanco-gold/30 text-blanco-cream placeholder:text-blanco-cream/40 focus-visible:border-blanco-gold focus-visible:ring-blanco-gold/20"
            />
            <Button
              type="submit"
              disabled={loading}
              className="h-12 px-6 rounded-xl bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white shadow-[0_6px_20px_-4px_rgba(212,175,55,0.6)] hover:-translate-y-0.5 transition-all disabled:opacity-60"
            >
              {loading ? "Subscribing…" : "Subscribe"}
              <ArrowRight className="size-4 ml-1" />
            </Button>
          </form>
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 py-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4">
            <button
              onClick={() => navigate("home")}
              className="flex items-center gap-2.5 mb-4 group"
              aria-label="Blanco Bake Shop home"
            >
              <span className="transition-transform group-hover:scale-105">
                <BlancoMonogram size={44} />
              </span>
              <BlancoWordmark />
            </button>
            <p className="text-sm text-blanco-cream/65 leading-relaxed max-w-xs mb-5">
              {siteConfig.shortDescription}
            </p>
            {/* Compact square map */}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${siteConfig.location.mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-44 h-44 rounded-xl overflow-hidden border border-blanco-gold/30 hover:border-blanco-gold/60 transition-colors group relative"
              aria-label="Open Blanco Bake Shop location in Google Maps"
            >
              <iframe
                title="Blanco Bake Shop location"
                src={siteConfig.location.mapEmbed}
                className="w-full h-full grayscale-[0.3] group-hover:grayscale-0 transition-all"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="absolute bottom-1.5 left-1.5 right-1.5 flex items-center gap-1 rounded-md bg-blanco-cocoa/85 px-2 py-1 text-[10px] text-blanco-cream backdrop-blur-sm">
                <MapPin className="size-3 text-blanco-gold" />
                {siteConfig.location.city}
              </span>
            </a>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blanco-gold mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {EXPLORE.map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => navigate(l.view, l.params)}
                    className="group flex items-center gap-1.5 text-sm text-blanco-cream/70 hover:text-blanco-gold transition-colors"
                  >
                    <span className="size-1 rounded-full bg-blanco-gold/50 group-hover:bg-blanco-gold transition-colors" />
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blanco-gold mb-4">
              Visit & Contact
            </h4>
            <ul className="space-y-3 text-sm text-blanco-cream/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="size-4 text-blanco-gold mt-0.5 shrink-0" />
                <span>{siteConfig.location.line1}, {siteConfig.location.city}</span>
              </li>
              <li>
                <a href={siteConfig.contact.phoneHref} className="flex items-center gap-2.5 hover:text-blanco-gold transition-colors">
                  <Phone className="size-4 text-blanco-gold shrink-0" />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a href={siteConfig.contact.emailHref} className="flex items-center gap-2.5 hover:text-blanco-gold transition-colors">
                  <Mail className="size-4 text-blanco-gold shrink-0" />
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
            <div className="mt-4 pt-3 border-t border-blanco-gold/15">
              <div className="flex items-center gap-2 text-xs text-blanco-cream/60 mb-1.5">
                <Clock className="size-3.5 text-blanco-gold" />
                <span className="font-medium uppercase tracking-wider">Hours</span>
              </div>
              <ul className="space-y-1 text-xs text-blanco-cream/65">
                {siteConfig.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-2">
                    <span>{h.day}</span>
                    <span className="text-blanco-cream/85 tabular-nums">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social + ratings */}
          <div className="col-span-2 md:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blanco-gold mb-4">
              Follow
            </h4>
            <div className="grid grid-cols-4 md:grid-cols-2 gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex items-center justify-center size-10 rounded-xl border border-blanco-gold/25 bg-white/5 text-blanco-cream/70 hover:text-blanco-gold hover:border-blanco-gold/60 hover:bg-blanco-gold/10 transition-all"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
            <div className="mt-5 rounded-xl border border-blanco-gold/20 bg-white/5 p-3">
              <div className="flex items-center gap-1 text-blanco-gold mb-0.5">
                {"★★★★★".split("").map((s, i) => (
                  <span key={i} className="text-sm">{s}</span>
                ))}
              </div>
              <p className="text-[11px] text-blanco-cream/70 leading-snug">
                <span className="font-semibold text-blanco-cream">4.9</span> · 2,847 reviews
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-5 border-t border-blanco-gold/15">
          <p className="text-xs text-blanco-cream/55 text-center sm:text-left">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-blanco-cream/55">
            Baked with <Heart className="size-3 text-blanco-rose fill-blanco-rose/70" /> in Wah Cantt
          </p>
          <div className="flex items-center gap-4 text-xs text-blanco-cream/55">
            <button onClick={() => navigate("contact")} className="hover:text-blanco-gold transition-colors">
              Privacy
            </button>
            <button onClick={() => navigate("contact")} className="hover:text-blanco-gold transition-colors">
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
