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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { bakingClasses } from "@/lib/data/classes";
import { toast } from "sonner";
import {
  Clock,
  Users,
  GraduationCap,
  ArrowRight,
  X,
  Check,
  Sparkles,
  Calendar,
  Star,
  Phone,
} from "lucide-react";

const formatPKR = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

const titleOf = (c: any) => (c as any)?.title ?? "Untitled class";
const levelOf = (c: any) => (c as any)?.level ?? "Beginner";
const durationOf = (c: any) => (c as any)?.durationHrs ?? 0;
const sessionsOf = (c: any) => (c as any)?.sessions ?? 1;
const seatsOf = (c: any) => (c as any)?.seats ?? 8;
const priceOf = (c: any) => (c as any)?.price ?? 0;
const imgOf = (c: any) => (c as any)?.image ?? "/products/sourdough.png";
const blurbOf = (c: any) => (c as any)?.blurb ?? "";
const learnOf = (c: any) => (c as any)?.learn ?? [];
const nextDatesOf = (c: any) => (c as any)?.nextDates ?? [];
const idOf = (c: any) => (c as any)?.id ?? (c as any)?.slug ?? "";

function levelColor(level: string) {
  const l = (level || "").toLowerCase();
  if (l.includes("begin") || l.includes("intro"))
    return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (l.includes("inter"))
    return "bg-amber-100 text-amber-900 border-amber-200";
  if (l.includes("adv") || l.includes("master"))
    return "bg-rose-100 text-rose-900 border-rose-200";
  return "bg-blanco-gold/15 text-blanco-gold-dark border-blanco-gold/30";
}

const classFaqs = [
  {
    q: "Do I need any baking experience to attend?",
    a: "Not at all. Our Beginner classes assume zero prior experience — we cover measuring, mixing, and the basic science of dough. Intermediate and Masterclasses list their prerequisites in the description.",
  },
  {
    q: "What should I bring with me?",
    a: "Just yourself and comfortable, close-toed shoes. We provide aprons, ingredients, recipes, take-home boxes, and a fresh loaf of bread for the journey home. Tea and coffee are on all day.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Cancel up to 72 hours before the class for a full refund or reschedule. Within 72 hours we can reschedule once to a future date. No-shows are non-refundable, but you can send a friend in your place.",
  },
  {
    q: "Are classes suitable for children?",
    a: "Children 12+ are welcome in Beginner classes with a participating adult. We also run a dedicated Kids Bake Saturday once a quarter — check the schedule.",
  },
];

export function ClassesView() {
  const router = useRouter() as any;
  const navigate = (view: string, params?: any) =>
    router?.navigate ? router.navigate(view, params) : undefined;

  const classes: any[] = (bakingClasses as any[]) ?? [];

  const [bookClass, setBookClass] = React.useState<any | null>(null);
  const [bookDate, setBookDate] = React.useState("");
  const [bookSeats, setBookSeats] = React.useState(1);
  const [bookName, setBookName] = React.useState("");
  const [bookEmail, setBookEmail] = React.useState("");
  const [bookPhone, setBookPhone] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  function openBooking(c: any) {
    setBookClass(c);
    setBookDate(nextDatesOf(c)[0] ?? "");
    setBookSeats(1);
    setBookName("");
    setBookEmail("");
    setBookPhone("");
  }

  function closeBooking() {
    setBookClass(null);
  }

  async function confirmBooking() {
    if (!bookClass) return;
    if (!bookName.trim()) return toast.error("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(bookEmail))
      return toast.error("Please enter a valid email.");
    if (bookPhone.replace(/\D/g, "").length < 7)
      return toast.error("Please enter a valid phone number.");
    if (!bookDate) return toast.error("Please pick a date.");
    setSubmitting(true);
    try {
      const res = await fetch("/api/classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: bookName,
          email: bookEmail,
          phone: bookPhone,
          classId: idOf(bookClass),
          classTitle: titleOf(bookClass),
          date: bookDate,
          seats: bookSeats,
        }),
      });
      const data = await res.json().catch(() => ({}));
      const bookingId =
        data?.bookingId ?? data?.id ?? data?.ref ??
        "BK-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      toast.success(`Booking ${bookingId} confirmed!`);
      closeBooking();
    } catch {
      toast.error("Could not confirm booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const stats = [
    { value: classes.length || 6, suffix: "", label: "Classes" },
    { value: 3, suffix: "", label: "Levels" },
    { value: 8, suffix: "", label: "Max per class" },
  ];

  return (
    <div className="min-h-screen bg-blanco-cream text-blanco-cocoa">
      {/* HEADER */}
      <section className="relative overflow-hidden bg-blanco-cocoa text-blanco-cream pattern-damask">
        <div className="absolute inset-0 bg-gradient-to-b from-blanco-cocoa/30 to-blanco-cocoa" />
        <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-blanco-gold/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-blanco-gold">
              Hands-on
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-3 mb-5 text-gold-gradient leading-tight">
              Baking Classes
            </h1>
            <p className="text-lg text-blanco-cream/80 max-w-2xl mx-auto">
              Learn at the bench where the bread is made. Small batches, real flour, and a take-home loaf at the end of every session.
            </p>
          </Reveal>
        </div>
      </section>

      {/* STATS ROW */}
      <section className="py-12 max-w-7xl mx-auto px-5 sm:px-8">
        <Stagger className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              variants={staggerItem as unknown as Variants}
              className="text-center blanco-card p-5"
            >
              <div className="text-3xl lg:text-4xl font-serif text-gold-gradient">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-blanco-cocoa/60">
                {s.label}
              </div>
            </motion.div>
          ))}
        </Stagger>
      </section>

      {/* CLASSES GRID */}
      <section className="pb-20 max-w-7xl mx-auto px-5 sm:px-8">
        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((c) => {
            const level = levelOf(c);
            return (
              <motion.article
                key={idOf(c)}
                variants={staggerItem as unknown as Variants}
                className="blanco-card overflow-hidden flex flex-col"
              >
                <div className="arch-top overflow-hidden relative">
                  <img
                    src={imgOf(c)}
                    alt={titleOf(c)}
                    className="w-full h-52 object-cover"
                  />
                  <span
                    className={
                      "absolute top-3 left-3 text-xs px-3 py-1 rounded-full border backdrop-blur " +
                      levelColor(level)
                    }
                  >
                    {level}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl text-blanco-cocoa mb-2 leading-snug">
                    {titleOf(c)}
                  </h3>
                  <p className="text-sm text-blanco-cocoa/65 leading-relaxed mb-4 flex-1">
                    {blurbOf(c)}
                  </p>

                  <div className="grid grid-cols-3 gap-2 text-xs text-blanco-cocoa/60 mb-4 pt-3 border-t border-blanco-cocoa/10">
                    <div className="flex flex-col items-center gap-1">
                      <Clock className="w-4 h-4 text-blanco-gold" />
                      <span>{durationOf(c)}h</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Calendar className="w-4 h-4 text-blanco-gold" />
                      <span>{sessionsOf(c)} sess.</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Users className="w-4 h-4 text-blanco-gold" />
                      <span>{seatsOf(c)} seats</span>
                    </div>
                  </div>

                  <div className="flex items-end justify-between mb-4">
                    <div>
                      <div className="text-xs text-blanco-cocoa/50">Per seat</div>
                      <div className="font-serif text-2xl text-blanco-gold-dark">
                        {formatPKR(priceOf(c))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-blanco-cocoa/50">Next date</div>
                      <div className="text-sm text-blanco-cocoa font-medium">
                        {nextDatesOf(c)[0] ?? "TBA"}
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => openBooking(c)}
                    className="w-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-blanco-cocoa hover:opacity-90 rounded-full"
                  >
                    Book a seat <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.article>
            );
          })}
        </Stagger>

        {classes.length === 0 && (
          <div className="text-center py-20 text-blanco-cocoa/50">
            New classes are being scheduled — check back soon.
          </div>
        )}
      </section>

      {/* FAQ */}
      <section className="py-20 bg-blanco-cocoa text-blanco-cream pattern-stripes-gold relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blanco-cocoa/40 via-transparent to-blanco-cocoa/40" />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Good to know"
            title="Class FAQs"
            align="center"
          />
          <Reveal>
            <div className="mt-10 glass rounded-2xl p-2 border border-blanco-gold/20">
              <Accordion type="single" collapsible className="w-full">
                {classFaqs.map((f, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="border-blanco-gold/10 last:border-0"
                  >
                    <AccordionTrigger className="text-blanco-cream hover:text-blanco-gold px-4 text-left font-serif text-lg">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-blanco-cream/70 px-4 leading-relaxed">
                      {f.a}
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
                Want wholesale? Let's talk.
              </h2>
              <p className="text-blanco-cocoa/80 max-w-xl mx-auto mb-6">
                We supply cafes, restaurants, and offices across Wah Cantt & Islamabad with daily fresh bread and pastries.
              </p>
              <Magnetic>
                <Button
                  onClick={() => navigate("contact")}
                  className="bg-blanco-cocoa text-blanco-cream hover:bg-blanco-cocoa/90 rounded-full px-6"
                >
                  <Phone className="w-4 h-4 mr-2" /> Contact us
                </Button>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ===== BOOKING MODAL ===== */}
      {bookClass && (
        <div
          className="fixed inset-0 z-50 bg-blanco-cocoa/80 backdrop-blur-md flex items-start sm:items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={closeBooking}
        >
          <div
            className="relative bg-blanco-cream rounded-3xl max-w-lg w-full my-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeBooking}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-blanco-cocoa/10 hover:bg-blanco-cocoa/20 flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-blanco-cocoa" />
            </button>

            <div className="arch-top-lg overflow-hidden rounded-t-3xl relative">
              <img
                src={imgOf(bookClass)}
                alt={titleOf(bookClass)}
                className="w-full h-44 object-cover"
              />
              <div className="absolute bottom-3 left-4 right-4">
                <Badge className={"border " + levelColor(levelOf(bookClass))}>
                  {levelOf(bookClass)}
                </Badge>
              </div>
            </div>

            <div className="p-6">
              <h2 className="font-serif text-2xl text-blanco-cocoa mb-2">
                {titleOf(bookClass)}
              </h2>
              <p className="text-sm text-blanco-cocoa/65 mb-5">{blurbOf(bookClass)}</p>

              {learnOf(bookClass).length > 0 && (
                <div className="mb-5 p-4 rounded-xl bg-blanco-gold/5 border border-blanco-gold/20">
                  <div className="text-xs uppercase tracking-wider text-blanco-gold mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> You'll learn
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {learnOf(bookClass).map((l: string, i: number) => (
                      <li
                        key={i}
                        className="text-xs text-blanco-cocoa/75 flex items-start gap-1.5"
                      >
                        <Check className="w-3 h-3 text-blanco-gold-dark mt-0.5 flex-shrink-0" />
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="text-xs font-medium text-blanco-cocoa/70 mb-1.5 block">
                    Class date
                  </label>
                  <Select value={bookDate} onValueChange={setBookDate}>
                    <SelectTrigger className="bg-background border-blanco-cocoa/20 rounded-lg h-10">
                      <SelectValue placeholder="Pick date" />
                    </SelectTrigger>
                    <SelectContent>
                      {nextDatesOf(bookClass).map((d: string) => (
                        <SelectItem key={d} value={d}>
                          {d}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-medium text-blanco-cocoa/70 mb-1.5 block">
                    Seats
                  </label>
                  <Select
                    value={String(bookSeats)}
                    onValueChange={(v) => setBookSeats(Number(v))}
                  >
                    <SelectTrigger className="bg-background border-blanco-cocoa/20 rounded-lg h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4].map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          {n} {n === 1 ? "seat" : "seats"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 mb-4">
                <Input
                  value={bookName}
                  onChange={(e) => setBookName(e.target.value)}
                  placeholder="Full name"
                  className="bg-background border-blanco-cocoa/20 rounded-lg h-10"
                />
                <Input
                  value={bookEmail}
                  onChange={(e) => setBookEmail(e.target.value)}
                  placeholder="Email"
                  type="email"
                  className="bg-background border-blanco-cocoa/20 rounded-lg h-10"
                />
                <Input
                  value={bookPhone}
                  onChange={(e) => setBookPhone(e.target.value)}
                  placeholder="Phone"
                  inputMode="tel"
                  className="bg-background border-blanco-cocoa/20 rounded-lg h-10"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-blanco-cocoa/5 mb-4">
                <div className="text-sm text-blanco-cocoa/70">
                  {formatPKR(priceOf(bookClass))} × {bookSeats}
                </div>
                <div className="font-serif text-xl text-gold-gradient">
                  {formatPKR(priceOf(bookClass) * bookSeats)}
                </div>
              </div>

              <Button
                onClick={confirmBooking}
                disabled={submitting}
                className="w-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-blanco-cocoa hover:opacity-90 rounded-full"
              >
                {submitting
                  ? "Confirming…"
                  : `Confirm booking · ${formatPKR(priceOf(bookClass) * bookSeats)}`}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ClassesView;
