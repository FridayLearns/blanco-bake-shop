"use client";

import * as React from "react";
import { useRouter } from "@/lib/router/store";
import { Reveal, Magnetic } from "@/components/blanco/motion";
import { SectionHeading } from "@/components/blanco/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  PartyPopper,
  Home,
  ShoppingBag,
  Sparkles,
  Crown,
  Layers,
  Cake,
  Snowflake,
  CheckCircle2,
} from "lucide-react";

const formatPKR = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

type Size = { label: string; servings: number; price: number };
type Frosting = { label: string; price: number; icon: any };

const SIZES: Size[] = [
  { label: '6"', servings: 8, price: 3500 },
  { label: '8"', servings: 14, price: 5500 },
  { label: '10"', servings: 24, price: 8500 },
  { label: '12"', servings: 40, price: 13000 },
];

const FLAVOURS = [
  "Red Velvet",
  "Chocolate",
  "Vanilla Bean",
  "Lemon",
  "Carrot",
  "Coffee",
];

const FROSTINGS: Frosting[] = [
  { label: "Cream Cheese", price: 0, icon: Snowflake },
  { label: "Buttercream", price: 0, icon: Cake },
  { label: "Ganache", price: 0, icon: Sparkles },
  { label: "Fondant", price: 2000, icon: Crown },
];

const OCCASIONS = ["Birthday", "Wedding", "Anniversary", "Engagement", "Baby Shower", "Other"];

const STEPS = ["Size", "Flavour", "Frosting", "Occasion", "Your details"];

export function CustomCakeView() {
  const router = useRouter() as any;
  const navigate = (view: string, params?: any) =>
    router?.navigate ? router.navigate(view, params) : undefined;

  const [step, setStep] = React.useState(0);
  const [size, setSize] = React.useState<Size | null>(null);
  const [flavour, setFlavour] = React.useState<string | null>(null);
  const [frosting, setFrosting] = React.useState<Frosting | null>(null);
  const [occasion, setOccasion] = React.useState<string>("");
  const [message, setMessage] = React.useState<string>("");
  const [tiered, setTiered] = React.useState(false);
  const [goldLeaf, setGoldLeaf] = React.useState(false);

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [deliveryDate, setDeliveryDate] = React.useState("");
  const [deliveryAddress, setDeliveryAddress] = React.useState("");

  const [submitting, setSubmitting] = React.useState(false);
  const [order, setOrder] = React.useState<{ orderId: string } | null>(null);

  const basePrice = size?.price ?? 0;
  const frostingExtra = frosting?.price ?? 0;
  const tierExtra = tiered ? 3000 : 0;
  const goldExtra = goldLeaf ? 1500 : 0;
  const total = basePrice + frostingExtra + tierExtra + goldExtra;

  const minDate = React.useMemo(() => {
    const d = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
    return d.toISOString().slice(0, 10);
  }, []);

  function validateStep(s: number): boolean {
    if (s === 0 && !size) {
      toast.error("Please choose a cake size to continue.");
      return false;
    }
    if (s === 1 && !flavour) {
      toast.error("Please pick a flavour.");
      return false;
    }
    if (s === 2 && !frosting) {
      toast.error("Please choose a frosting & finish.");
      return false;
    }
    if (s === 3 && !occasion) {
      toast.error("Please select an occasion.");
      return false;
    }
    if (s === 4) {
      if (!name.trim()) {
        toast.error("Please enter your name.");
        return false;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        toast.error("Please enter a valid email address.");
        return false;
      }
      if (phone.replace(/\D/g, "").length < 7) {
        toast.error("Please enter a valid phone number.");
        return false;
      }
      if (!deliveryDate) {
        toast.error("Please pick a delivery date.");
        return false;
      }
      if (new Date(deliveryDate) < new Date(minDate)) {
        toast.error("Custom cakes need at least 72 hours' lead time.");
        return false;
      }
      if (!deliveryAddress.trim()) {
        toast.error("Please enter a delivery address.");
        return false;
      }
    }
    return true;
  }

  function next() {
    if (!validateStep(step)) return;
    if (step < 4) setStep(step + 1);
    else placeOrder();
  }

  function back() {
    if (step > 0) setStep(step - 1);
  }

  async function placeOrder() {
    setSubmitting(true);
    try {
      const res = await fetch("/api/custom-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          size: size?.label,
          servings: size?.servings,
          flavour,
          frosting: frosting?.label,
          occasion,
          message,
          tiered,
          goldLeaf,
          name,
          email,
          phone,
          deliveryDate,
          deliveryAddress,
          total,
        }),
      });
      const data = await res.json().catch(() => ({}));
      const orderId =
        data?.orderId ?? data?.id ?? data?.ref ??
        "BB-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      setOrder({ orderId });
      toast.success(`Order ${orderId} placed!`);
    } catch (e) {
      toast.error("Could not place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  /* ---------- SUCCESS CARD ---------- */
  if (order) {
    return (
      <div className="min-h-screen bg-blanco-cream flex items-center justify-center px-5 sm:px-8 py-20">
        <Reveal>
          <div className="max-w-xl mx-auto blanco-card p-10 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-blanco-gold-dark via-blanco-gold to-blanco-gold-light flex items-center justify-center mb-6 glow-gold">
              <PartyPopper className="w-9 h-9 text-blanco-cocoa" />
            </div>
            <span className="text-xs uppercase tracking-[0.3em] text-blanco-gold">
              Order confirmed
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl text-blanco-cocoa mt-2 mb-3">
              Your cake is on the bench!
            </h2>
            <p className="text-blanco-cocoa/70 mb-6">
              We've emailed a confirmation to <strong>{email}</strong>. Our head
              decorator will call within 24 hours to confirm details.
            </p>
            <div className="rounded-xl bg-blanco-cocoa/5 border border-blanco-gold/30 p-5 mb-6">
              <div className="text-xs uppercase tracking-wider text-blanco-cocoa/60">
                Order reference
              </div>
              <div className="font-serif text-2xl text-gold-gradient mt-1">
                {order.orderId}
              </div>
              <div className="mt-3 text-sm text-blanco-cocoa/70 grid grid-cols-2 gap-2 text-left">
                <span>Size</span>
                <span className="text-right">{size?.label} · {size?.servings} servings</span>
                <span>Flavour</span>
                <span className="text-right">{flavour}</span>
                <span>Frosting</span>
                <span className="text-right">{frosting?.label}</span>
                <span>Delivery</span>
                <span className="text-right">{deliveryDate}</span>
                <span className="font-semibold">Total</span>
                <span className="text-right font-semibold text-blanco-gold-dark">
                  {formatPKR(total)}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button
                onClick={() => navigate("home")}
                className="bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-blanco-cocoa hover:opacity-90 rounded-full px-6"
              >
                <Home className="w-4 h-4 mr-2" /> Back home
              </Button>
              <Button
                onClick={() => navigate("shop")}
                variant="outline"
                className="border-blanco-cocoa/30 text-blanco-cocoa hover:bg-blanco-cocoa/5 rounded-full px-6"
              >
                <ShoppingBag className="w-4 h-4 mr-2" /> Shop more
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    );
  }

  /* ---------- BUILDER ---------- */
  return (
    <div className="min-h-screen bg-blanco-cream text-blanco-cocoa">
      {/* HEADER */}
      <section className="relative overflow-hidden bg-blanco-cocoa text-blanco-cream pattern-damask">
        <div className="absolute inset-0 bg-gradient-to-b from-blanco-cocoa/30 to-blanco-cocoa" />
        <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-blanco-gold/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-blanco-gold">
              Made to order
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-3 mb-5 text-gold-gradient leading-tight">
              Build Your Celebration Cake
            </h1>
            <p className="text-lg text-blanco-cream/80 max-w-2xl">
              Five quick steps. Real butter, real chocolate, real patience — assembled by our decorators around your story. Live price updates as you choose.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-blanco-cream/70">
              <Clock className="w-4 h-4 text-blanco-gold" />
              <span>72-hour lead time on all custom cakes</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1fr_380px] gap-10">
          {/* ===== LEFT: STEPPER ===== */}
          <div>
            {/* progress */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-[0.2em] text-blanco-gold">
                  Step {step + 1} of {STEPS.length}
                </span>
                <span className="text-sm text-blanco-cocoa/60">
                  {STEPS[step]}
                </span>
              </div>
              <div className="h-2 rounded-full bg-blanco-cocoa/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light transition-all duration-500"
                  style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                />
              </div>
              <div className="mt-3 hidden sm:flex items-center gap-1.5">
                {STEPS.map((label, i) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <div
                      className={
                        "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors " +
                        (i < step
                          ? "bg-blanco-gold text-blanco-cocoa"
                          : i === step
                          ? "bg-blanco-cocoa text-blanco-cream ring-2 ring-blanco-gold"
                          : "bg-blanco-cocoa/10 text-blanco-cocoa/50")
                      }
                    >
                      {i < step ? <Check className="w-3 h-3" /> : i + 1}
                    </div>
                    {i < STEPS.length - 1 && (
                      <div
                        className={
                          "w-6 h-px " +
                          (i < step ? "bg-blanco-gold" : "bg-blanco-cocoa/15")
                        }
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* ---------- STEP 1: SIZE ---------- */}
            {step === 0 && (
              <Reveal>
                <h2 className="font-serif text-2xl lg:text-3xl text-blanco-cocoa mb-2">
                  Choose a size
                </h2>
                <p className="text-blanco-cocoa/60 mb-6">
                  Pick the round that fits your guest list.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {SIZES.map((s) => {
                    const active = size?.label === s.label;
                    return (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => setSize(s)}
                        className={
                          "relative text-left p-6 rounded-2xl border-2 transition-all " +
                          (active
                            ? "border-blanco-gold bg-blanco-gold/10 glow-gold"
                            : "border-blanco-cocoa/15 hover:border-blanco-gold/50 bg-background")
                        }
                      >
                        {active && (
                          <CheckCircle2 className="absolute top-4 right-4 w-5 h-5 text-blanco-gold-dark" />
                        )}
                        <div className="font-serif text-3xl text-blanco-cocoa">
                          {s.label}
                        </div>
                        <div className="text-sm text-blanco-cocoa/60 mt-1">
                          Serves {s.servings} guests
                        </div>
                        <div className="mt-4 text-lg font-semibold text-blanco-gold-dark">
                          {formatPKR(s.price)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </Reveal>
            )}

            {/* ---------- STEP 2: FLAVOUR ---------- */}
            {step === 1 && (
              <Reveal>
                <h2 className="font-serif text-2xl lg:text-3xl text-blanco-cocoa mb-2">
                  Pick a flavour
                </h2>
                <p className="text-blanco-cocoa/60 mb-6">
                  Six signature sponges, baked fresh the morning of.
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {FLAVOURS.map((f) => {
                    const active = flavour === f;
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFlavour(f)}
                        className={
                          "p-5 rounded-2xl border-2 transition-all text-left " +
                          (active
                            ? "border-blanco-gold bg-blanco-gold/10 glow-gold"
                            : "border-blanco-cocoa/15 hover:border-blanco-gold/50 bg-background")
                        }
                      >
                        <Cake className={"w-6 h-6 mb-3 " + (active ? "text-blanco-gold-dark" : "text-blanco-cocoa/40")} />
                        <div className="font-serif text-lg text-blanco-cocoa">
                          {f}
                        </div>
                        <div className="text-xs text-blanco-cocoa/50 mt-1">
                          Included
                        </div>
                      </button>
                    );
                  })}
                </div>
              </Reveal>
            )}

            {/* ---------- STEP 3: FROSTING ---------- */}
            {step === 2 && (
              <Reveal>
                <h2 className="font-serif text-2xl lg:text-3xl text-blanco-cocoa mb-2">
                  Frosting & finish
                </h2>
                <p className="text-blanco-cocoa/60 mb-6">
                  The coat that turns cake into celebration.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {FROSTINGS.map((f) => {
                    const active = frosting?.label === f.label;
                    const Icon = f.icon;
                    return (
                      <button
                        key={f.label}
                        type="button"
                        onClick={() => setFrosting(f)}
                        className={
                          "relative p-6 rounded-2xl border-2 transition-all text-left " +
                          (active
                            ? "border-blanco-gold bg-blanco-gold/10 glow-gold"
                            : "border-blanco-cocoa/15 hover:border-blanco-gold/50 bg-background")
                        }
                      >
                        {active && (
                          <CheckCircle2 className="absolute top-4 right-4 w-5 h-5 text-blanco-gold-dark" />
                        )}
                        <Icon className={"w-7 h-7 mb-3 " + (active ? "text-blanco-gold-dark" : "text-blanco-cocoa/40")} />
                        <div className="font-serif text-lg text-blanco-cocoa">
                          {f.label}
                        </div>
                        <div className="text-xs text-blanco-cocoa/60 mt-1">
                          {f.price > 0 ? `+${formatPKR(f.price)}` : "Included"}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </Reveal>
            )}

            {/* ---------- STEP 4: OCCASION ---------- */}
            {step === 3 && (
              <Reveal>
                <h2 className="font-serif text-2xl lg:text-3xl text-blanco-cocoa mb-2">
                  Occasion & message
                </h2>
                <p className="text-blanco-cocoa/60 mb-6">
                  Tell us what we're celebrating.
                </p>

                <div className="space-y-5">
                  <div>
                    <label className="text-sm font-medium text-blanco-cocoa mb-2 block">
                      Occasion
                    </label>
                    <Select value={occasion} onValueChange={setOccasion}>
                      <SelectTrigger className="bg-background border-blanco-cocoa/20 rounded-xl h-12">
                        <SelectValue placeholder="Choose an occasion" />
                      </SelectTrigger>
                      <SelectContent>
                        {OCCASIONS.map((o) => (
                          <SelectItem key={o} value={o}>
                            {o}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-blanco-cocoa mb-2 block">
                      Message on cake <span className="text-blanco-cocoa/50">(optional)</span>
                    </label>
                    <Textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder='e.g. "Happy 30th, Sana!"'
                      maxLength={60}
                      className="bg-background border-blanco-cocoa/20 rounded-xl resize-none"
                      rows={3}
                    />
                    <div className="text-xs text-blanco-cocoa/50 mt-1 text-right">
                      {message.length}/60
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setTiered((v) => !v)}
                      className={
                        "p-5 rounded-2xl border-2 text-left transition-all " +
                        (tiered
                          ? "border-blanco-gold bg-blanco-gold/10"
                          : "border-blanco-cocoa/15 hover:border-blanco-gold/50 bg-background")
                      }
                    >
                      <Layers className={"w-6 h-6 mb-2 " + (tiered ? "text-blanco-gold-dark" : "text-blanco-cocoa/40")} />
                      <div className="font-serif text-lg text-blanco-cocoa">Tiered</div>
                      <div className="text-xs text-blanco-cocoa/60 mt-1">
                        Two stacked layers · +{formatPKR(3000)}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setGoldLeaf((v) => !v)}
                      className={
                        "p-5 rounded-2xl border-2 text-left transition-all " +
                        (goldLeaf
                          ? "border-blanco-gold bg-blanco-gold/10"
                          : "border-blanco-cocoa/15 hover:border-blanco-gold/50 bg-background")
                      }
                    >
                      <Crown className={"w-6 h-6 mb-2 " + (goldLeaf ? "text-blanco-gold-dark" : "text-blanco-cocoa/40")} />
                      <div className="font-serif text-lg text-blanco-cocoa">Edible gold leaf</div>
                      <div className="text-xs text-blanco-cocoa/60 mt-1">
                        Hand-applied 24k · +{formatPKR(1500)}
                      </div>
                    </button>
                  </div>
                </div>
              </Reveal>
            )}

            {/* ---------- STEP 5: DETAILS ---------- */}
            {step === 4 && (
              <Reveal>
                <h2 className="font-serif text-2xl lg:text-3xl text-blanco-cocoa mb-2">
                  Your details
                </h2>
                <p className="text-blanco-cocoa/60 mb-6">
                  Where should the cake go, and who do we call?
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-1">
                    <label className="text-sm font-medium text-blanco-cocoa mb-2 block">
                      Full name
                    </label>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="bg-background border-blanco-cocoa/20 rounded-xl h-12"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <label className="text-sm font-medium text-blanco-cocoa mb-2 block">
                      Phone
                    </label>
                    <Input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03xx-xxxxxxx"
                      inputMode="tel"
                      className="bg-background border-blanco-cocoa/20 rounded-xl h-12"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-blanco-cocoa mb-2 block">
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
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-blanco-cocoa mb-2 block">
                      Delivery date
                    </label>
                    <Input
                      type="date"
                      min={minDate}
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="bg-background border-blanco-cocoa/20 rounded-xl h-12"
                    />
                    <div className="text-xs text-blanco-cocoa/50 mt-1">
                      Earliest: {minDate} (72-hour lead time)
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-blanco-cocoa mb-2 block">
                      Delivery address
                    </label>
                    <Textarea
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="House, street, area, city"
                      className="bg-background border-blanco-cocoa/20 rounded-xl resize-none"
                      rows={3}
                    />
                  </div>
                </div>
              </Reveal>
            )}

            {/* NAV */}
            <div className="mt-10 flex items-center justify-between gap-3">
              <Button
                onClick={back}
                disabled={step === 0}
                variant="ghost"
                className="text-blanco-cocoa hover:bg-blanco-cocoa/5 rounded-full px-5 disabled:opacity-30"
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
              <Magnetic>
                <Button
                  onClick={next}
                  disabled={submitting}
                  className="bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-blanco-cocoa hover:opacity-90 rounded-full px-7"
                >
                  {step < 4 ? (
                    <>
                      Continue <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  ) : submitting ? (
                    "Placing order…"
                  ) : (
                    <>
                      Place order · {formatPKR(total)} <Check className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </Magnetic>
            </div>
          </div>

          {/* ===== RIGHT: STICKY SUMMARY ===== */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="blanco-card p-6">
              <div className="arch-top overflow-hidden mb-5 border border-blanco-gold/20">
                <img
                  src="/products/red-velvet-cake.png"
                  alt="Your custom cake"
                  className="w-full h-44 object-cover animate-ken-burns"
                />
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-[0.2em] text-blanco-gold">
                  Live summary
                </span>
                <Badge className="bg-blanco-gold/15 text-blanco-gold-dark border border-blanco-gold/30 rounded-full">
                  Estimate
                </Badge>
              </div>

              <h3 className="font-serif text-2xl text-blanco-cocoa mb-1">
                Your celebration cake
              </h3>
              <p className="text-sm text-blanco-cocoa/60 mb-5">
                {size ? `${size.label} · ${size.servings} servings` : "Choose a size to begin"}
              </p>

              <div className="space-y-2 text-sm">
                <Row label="Size" value={size ? `${size.label} (${size.servings})` : "—"} price={basePrice} />
                <Row label="Flavour" value={flavour ?? "—"} />
                <Row label="Frosting" value={frosting?.label ?? "—"} price={frostingExtra} />
                <Row label="Tiered" value={tiered ? "Yes" : "No"} price={tierExtra} />
                <Row label="Gold leaf" value={goldLeaf ? "Yes" : "No"} price={goldExtra} />
              </div>

              <div className="my-5 h-px bg-blanco-cocoa/10" />

              <div className="flex items-end justify-between">
                <span className="text-sm text-blanco-cocoa/60">Estimated total</span>
                <span className="font-serif text-3xl text-gold-gradient">
                  {formatPKR(total)}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-blanco-cocoa/60">
                <Clock className="w-3.5 h-3.5 text-blanco-gold" />
                <span>72hr lead time · free local delivery</span>
              </div>

              <Button
                onClick={next}
                disabled={submitting}
                className="w-full mt-5 bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-blanco-cocoa hover:opacity-90 rounded-full"
              >
                {step < 4 ? "Continue" : `Place order · ${formatPKR(total)}`}
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function Row({
  label,
  value,
  price,
}: {
  label: string;
  value: string;
  price?: number;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-blanco-cocoa/60">{label}</span>
      <span className="text-blanco-cocoa font-medium text-right">
        {value}
        {price !== undefined && price > 0 && (
          <span className="text-blanco-cocoa/50 ml-1">+{formatPKR(price)}</span>
        )}
      </span>
    </div>
  );
}

export default CustomCakeView;
