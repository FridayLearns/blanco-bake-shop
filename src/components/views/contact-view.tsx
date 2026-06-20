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
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { siteConfig } from "@/lib/data/site";
import { faqs } from "@/lib/data/home";
import { toast } from "sonner";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  Instagram,
  Facebook,
  Send,
  ShoppingBag,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

const faqQ = (f: any) => (f as any)?.question ?? (f as any)?.q ?? (f as any)?.title ?? "";
const faqA = (f: any) => (f as any)?.answer ?? (f as any)?.a ?? (f as any)?.content ?? "";

const c = (siteConfig as any) ?? {};
const contact = c.contact ?? {};
const location = c.location ?? {};
const social = c.social ?? {};
const hours = c.hours ?? [];

export function ContactView() {
  const router = useRouter() as any;
  const navigate = (view: string, params?: any) =>
    router?.navigate ? router.navigate(view, params) : undefined;

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return toast.error("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email))
      return toast.error("Please enter a valid email.");
    if (!message.trim()) return toast.error("Please write a message.");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json().catch(() => ({}));
      const ticketId =
        data?.ticketId ?? data?.id ?? data?.ref ??
        "TK-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      toast.success(`Message ${ticketId} sent!`);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      toast.error("Could not send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const faqList = (faqs as any[]) ?? [];

  const socialLinks: { label: string; href: string; icon: any }[] = [];
  if (social.instagram)
    socialLinks.push({ label: "Instagram", href: social.instagram, icon: Instagram });
  if (social.facebook)
    socialLinks.push({ label: "Facebook", href: social.facebook, icon: Facebook });
  if (social.tiktok)
    socialLinks.push({
      label: "TikTok",
      href: social.tiktok,
      icon: ArrowUpRight,
    });
  if (social.pinterest)
    socialLinks.push({
      label: "Pinterest",
      href: social.pinterest,
      icon: ArrowUpRight,
    });

  const infoCards = [
    {
      icon: MapPin,
      title: "Visit the shop",
      lines: [location.line1, location.city].filter(Boolean),
      href: location.mapQuery
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}`
        : undefined,
      cta: "Open in Google Maps",
    },
    {
      icon: Phone,
      title: "Call us",
      lines: [contact.phone].filter(Boolean),
      href: contact.phoneHref,
      cta: "Tap to call",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      lines: [contact.whatsapp].filter(Boolean),
      href: contact.whatsappHref,
      cta: "Chat on WhatsApp",
    },
    {
      icon: Mail,
      title: "Email",
      lines: [contact.email].filter(Boolean),
      href: contact.emailHref,
      cta: "Send email",
    },
  ];

  return (
    <div className="min-h-screen bg-blanco-cream text-blanco-cocoa">
      {/* HEADER */}
      <section className="relative overflow-hidden bg-blanco-cocoa text-blanco-cream pattern-damask">
        <div className="absolute inset-0 bg-gradient-to-b from-blanco-cocoa/30 to-blanco-cocoa" />
        <div className="absolute -top-32 left-1/4 w-96 h-96 rounded-full bg-blanco-gold/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-blanco-gold">
              Say hello
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-3 mb-5 text-gold-gradient leading-tight">
              Visit & Contact
            </h1>
            <p className="text-lg text-blanco-cream/80 max-w-2xl mx-auto">
              Drop by for a warm loaf and a slow coffee, or send us a note — we read every message and reply within one business day.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="py-20 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          {/* LEFT: info cards */}
          <Reveal>
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-blanco-gold">
                Find us
              </span>
              <h2 className="font-serif text-3xl text-blanco-cocoa mt-3 mb-8">
                The shop, the phone, the kettle
              </h2>

              <Stagger className="grid sm:grid-cols-2 gap-4">
                {infoCards.map((card, i) => {
                  const Icon = card.icon;
                  const inner = (
                    <>
                      <div className="w-11 h-11 rounded-full bg-blanco-gold/15 flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-blanco-gold-dark" />
                      </div>
                      <div className="text-xs uppercase tracking-wider text-blanco-cocoa/50 mb-1">
                        {card.title}
                      </div>
                      {card.lines.map((l, j) => (
                        <div
                          key={j}
                          className="text-blanco-cocoa font-medium leading-snug"
                        >
                          {l}
                        </div>
                      ))}
                      {card.href && card.cta && (
                        <div className="mt-3 text-xs text-blanco-gold-dark flex items-center gap-1 link-underline w-fit">
                          {card.cta}
                          <ExternalLink className="w-3 h-3" />
                        </div>
                      )}
                    </>
                  );
                  return (
                    <motion.div
                      key={i}
                      variants={staggerItem as unknown as Variants}
                      className="blanco-card p-5 hover:border-blanco-gold/50 transition-colors group"
                    >
                      {card.href ? (
                        <a
                          href={card.href}
                          target={card.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="block"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div>{inner}</div>
                      )}
                    </motion.div>
                  );
                })}
              </Stagger>

              {/* HOURS */}
              <div className="blanco-card p-6 mt-4">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-blanco-gold-dark" />
                  <h3 className="font-serif text-xl text-blanco-cocoa">Opening hours</h3>
                </div>
                <ul className="space-y-2">
                  {hours.map((h: any, i: number) => {
                    const day = (h as any)?.day ?? (h as any)?.label ?? "";
                    const time = (h as any)?.time ?? (h as any)?.hours ?? "";
                    return (
                      <li
                        key={i}
                        className="flex items-center justify-between text-sm py-1.5 border-b border-blanco-cocoa/10 last:border-0"
                      >
                        <span className="text-blanco-cocoa/70">{day}</span>
                        <span className="text-blanco-cocoa font-medium">{time}</span>
                      </li>
                    );
                  })}
                  {hours.length === 0 && (
                    <li className="text-sm text-blanco-cocoa/50">
                      Tue–Sun, 7am–8pm · Closed Mondays
                    </li>
                  )}
                </ul>
              </div>

              {/* SOCIALS */}
              {socialLinks.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="text-xs uppercase tracking-wider text-blanco-cocoa/50">
                    Follow along
                  </span>
                  {socialLinks.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-blanco-cocoa text-blanco-cream flex items-center justify-center hover:bg-blanco-gold hover:text-blanco-cocoa transition-colors"
                        aria-label={s.label}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </Reveal>

          {/* RIGHT: form */}
          <Reveal delay={0.1}>
            <div className="blanco-card p-6 lg:p-8">
              <span className="text-xs uppercase tracking-[0.3em] text-blanco-gold">
                Drop a note
              </span>
              <h2 className="font-serif text-3xl text-blanco-cocoa mt-3 mb-6">
                Send us a message
              </h2>
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-blanco-cocoa mb-1.5 block">
                    Your name
                  </label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="bg-background border-blanco-cocoa/20 rounded-xl h-12"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-blanco-cocoa mb-1.5 block">
                    Email
                  </label>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    type="email"
                    className="bg-background border-blanco-cocoa/20 rounded-xl h-12"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-blanco-cocoa mb-1.5 block">
                    Subject <span className="text-blanco-cocoa/50">(optional)</span>
                  </label>
                  <Input
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What's this about?"
                    className="bg-background border-blanco-cocoa/20 rounded-xl h-12"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-blanco-cocoa mb-1.5 block">
                    Message
                  </label>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you're thinking about…"
                    rows={5}
                    className="bg-background border-blanco-cocoa/20 rounded-xl resize-none"
                  />
                </div>
                <Magnetic>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-blanco-cocoa hover:opacity-90 rounded-full h-12"
                  >
                    {submitting ? (
                      "Sending…"
                    ) : (
                      <>
                        Send message <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </Magnetic>
                <p className="text-xs text-blanco-cocoa/50 text-center">
                  We reply within one business day. For urgent custom-cake enquiries, WhatsApp is fastest.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MAP */}
      <section className="pb-20 max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="rounded-3xl overflow-hidden border-2 border-blanco-gold/30 glow-gold">
            {location.mapEmbed ? (
              <iframe
                src={location.mapEmbed}
                className="w-full h-64 lg:h-80"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Blanco Bake Shop location"
              />
            ) : (
              <div className="w-full h-64 lg:h-80 bg-blanco-cocoa/10 flex items-center justify-center text-blanco-cocoa/50">
                Map loading…
              </div>
            )}
          </div>
          <div className="mt-3 text-center">
            {location.mapQuery && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-blanco-gold-dark link-underline"
              >
                Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-blanco-cocoa text-blanco-cream pattern-stripes-gold relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blanco-cocoa/40 via-transparent to-blanco-cocoa/40" />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Before you ask"
            title="Frequently asked"
            align="center"
          />
          <Reveal>
            <div className="mt-10 glass rounded-2xl p-2 border border-blanco-gold/20">
              <Accordion type="single" collapsible className="w-full">
                {faqList.slice(0, 6).map((f, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="border-blanco-gold/10 last:border-0"
                  >
                    <AccordionTrigger className="text-blanco-cream hover:text-blanco-gold px-4 text-left font-serif text-lg">
                      {faqQ(f)}
                    </AccordionTrigger>
                    <AccordionContent className="text-blanco-cream/70 px-4 leading-relaxed">
                      {faqA(f)}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-br from-blanco-gold-dark via-blanco-gold to-blanco-gold-light p-10 lg:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 pattern-damask opacity-30" />
            <div className="relative">
              <h2 className="font-serif text-3xl lg:text-4xl text-blanco-cocoa mb-3">
                Prefer to order?
              </h2>
              <p className="text-blanco-cocoa/80 max-w-xl mx-auto mb-6">
                Browse the bench online and have it ready for pickup or delivery.
              </p>
              <Magnetic>
                <Button
                  onClick={() => navigate("shop")}
                  className="bg-blanco-cocoa text-blanco-cream hover:bg-blanco-cocoa/90 rounded-full px-6"
                >
                  <ShoppingBag className="w-4 h-4 mr-2" /> Shop now
                </Button>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export default ContactView;
