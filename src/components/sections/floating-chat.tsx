"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  Clock,
  Truck,
  Cake,
  Phone,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BlancoMonogram } from "@/components/blanco/logo";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type Msg = {
  id: number;
  from: "bot" | "user";
  text: string;
};

/* ------------------------------------------------------------------ */
/*  Quick replies                                                      */
/* ------------------------------------------------------------------ */

const QUICK_REPLIES = [
  { label: "Opening hours?", icon: Clock, key: "hours" },
  { label: "Do you deliver?", icon: Truck, key: "delivery" },
  { label: "Custom cakes?", icon: Cake, key: "cakes" },
  { label: "Best sellers", icon: Sparkles, key: "best" },
];

/* ------------------------------------------------------------------ */
/*  Bot reply logic — keyword based canned responses                  */
/* ------------------------------------------------------------------ */

function getBotReply(input: string): string {
  const t = input.toLowerCase();
  const has = (...words: string[]) => words.some((w) => t.includes(w));

  if (has("hour", "open", "close", "time", "timing"))
    return "We're open every day from 7:00 AM to 11:00 PM! 🥐 Fresh bakes come out of the oven every morning at dawn.";
  if (has("deliver", "delivery", "ship", "home"))
    return "Yes! We offer free delivery within Wah Cantt on orders over Rs. 2,000. For nearby areas we charge a small fee. Just add items to your cart and checkout! 🚚";
  if (has("cake", "custom", "birthday", "party", "order"))
    return "Absolutely! We craft custom cakes for birthdays, weddings & all celebrations — pineapple, chocolate, almond & more. 🎂 Tell us the occasion and we'll make it special. Call us at +92 300 1234567 to place a custom order.";
  if (has("best", "popular", "sell", "recommend", "famous"))
    return "Our best-sellers are the Butter Croissant, Chocolate Truffle Cake, and Whole Wheat Loaf! ⭐ Scroll up to the Best Sellers carousel to see what customers love most.";
  if (has("price", "cost", "rate", "how much"))
    return "Our prices start from Rs. 150 for buns and biscuits, breads from Rs. 250, and cakes from Rs. 1,200. Check the catalogue for full pricing! 💰";
  if (has("location", "where", "address", "find", "map"))
    return "Find us on Main Road, Wah Cantt, Punjab, Pakistan. 📍 Check the footer map for directions — we're easy to spot with our green & gold storefront!";
  if (has("contact", "phone", "call", "number", "email", "whatsapp"))
    return "You can reach us at 📞 +92 300 1234567 or ✉️ hello@blancobakeshop.com. We're also on Instagram & Facebook @blancobakeshop!";
  if (has("veg", "vegetarian", "egg", "eggless", "vegan"))
    return "Most of our breads and buns are vegetarian. We also offer eggless cakes on request! Just let us know your preference when ordering. 🌿";
  if (has("fresh", "today", "bake"))
    return "Everything is baked fresh daily! 🥖 Our first batch is ready by 7 AM and we keep baking throughout the day so you always get the freshest treats.";
  if (has("hi", "hello", "hey", "salam", "assalam"))
    return "Hello and welcome to Blanco Bake Shop! 😊 How can I help you today? You can ask about our menu, timings, delivery, or custom orders.";
  if (has("thank", "thanks", "shukria"))
    return "You're most welcome! 💛 We can't wait to serve you something delicious. Visit us soon!";
  if (has("allerg", "nut", "gluten", "dairy", "milk"))
    return "We take allergies seriously! Please tell us about any allergies when ordering — we have options for gluten-sensitive and nut-free needs. Our staff can guide you on ingredients. 🛡️";
  if (has("payment", "pay", "cash", "card"))
    return "We accept cash, all major debit/credit cards, and mobile wallets (JazzCash, EasyPaisa). 💳";
  if (has("buy", "order", "cart", "purchase", "add"))
    return "To order, just browse our catalogue, tap the 'Add to Cart' button on any product, then click the cart icon (top right) to checkout! 🛒";

  return "Great question! 😊 For anything specific, our team is happy to help — call us at +92 300 1234567 or email hello@blancobakeshop.com. You can also check our catalogue and best sellers above!";
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

let _id = 0;
const nextId = () => ++_id;

export function FloatingChat() {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Msg[]>([
    {
      id: nextId(),
      from: "bot",
      text: "Hi there! 👋 Welcome to Blanco Bake Shop. How can I help you today?",
    },
  ]);
  const [input, setInput] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [unread, setUnread] = React.useState(1);

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  /* auto-scroll on new messages */
  React.useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  /* focus input when opened */
  React.useEffect(() => {
    if (open) {
      setUnread(0);
      const t = setTimeout(() => inputRef.current?.focus(), 350);
      return () => clearTimeout(t);
    }
  }, [open]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((m) => [...m, { id: nextId(), from: "user", text: trimmed }]);
    setInput("");
    setTyping(true);

    const delay = 700 + Math.random() * 600;
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        { id: nextId(), from: "bot", text: getBotReply(trimmed) },
      ]);
    }, delay);
  };

  const onQuick = (key: string) => {
    const map: Record<string, string> = {
      hours: "What are your opening hours?",
      delivery: "Do you deliver?",
      cakes: "Can I order a custom cake?",
      best: "What are your best sellers?",
    };
    send(map[key] ?? key);
  };

  return (
    <>
      {/* ===== Floating button ===== */}
      <motion.button
        aria-label={open ? "Close chat" : "Open chat support"}
        onClick={() => setOpen((v) => !v)}
        initial={false}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className={cn(
          "group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full",
          "shadow-[0_10px_30px_-6px_rgba(212,175,55,0.7)] transition-shadow",
          "lg:bottom-6 lg:right-6 lg:h-16 lg:w-16"
        )}
        style={{
          background:
            "linear-gradient(135deg, #B8941F 0%, #D4AF37 30%, #F4D977 50%, #D4AF37 70%, #B8941F 100%)",
        }}
      >
        {/* pulse ring */}
        {!open && (
          <span
            aria-hidden
            className="absolute inset-0 animate-ping rounded-full bg-blanco-gold/40"
            style={{ animationDuration: "2.5s" }}
          />
        )}
        {/* glow */}
        <span
          aria-hidden
          className="absolute inset-0 rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle at center, rgba(244,217,119,0.5), transparent 70%)",
          }}
        />
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 text-[#3D2E22]"
            >
              <X className="h-6 w-6 lg:h-7 lg:w-7" />
            </motion.span>
          ) : (
            <motion.span
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 text-[#3D2E22]"
            >
              <MessageCircle className="h-6 w-6 lg:h-7 lg:w-7" />
            </motion.span>
          )}
        </AnimatePresence>

        {/* unread badge */}
        {!open && unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-blanco-rose text-[10px] font-bold text-white ring-2 ring-white">
            {unread}
          </span>
        )}
      </motion.button>

      {/* ===== Chat panel ===== */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.92 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "fixed z-50 flex flex-col overflow-hidden rounded-3xl border border-blanco-gold/40 bg-white shadow-2xl",
              "bottom-24 right-5 w-[calc(100vw-2.5rem)] max-w-[380px]",
              "lg:bottom-28 lg:right-6 lg:max-w-[400px]"
            )}
            style={{
              height: "min(560px, calc(100vh - 7rem))",
              boxShadow:
                "0 24px 60px -12px rgba(74,55,40,0.35), 0 0 0 1px rgba(212,175,55,0.15)",
            }}
          >
            {/* ---- Header ---- */}
            <div
              className="relative flex items-center gap-3 px-4 py-3.5 text-cream"
              style={{
                background:
                  "linear-gradient(135deg, #4A3728 0%, #3D2E22 100%)",
              }}
            >
              {/* subtle gold glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  background:
                    "radial-gradient(circle at 20% 50%, rgba(212,175,55,0.3), transparent 60%)",
                }}
              />
              <div className="relative flex size-10 items-center justify-center rounded-full border border-blanco-gold/50 bg-cocoa/60">
                <BlancoMonogram size={30} />
              </div>
              <div className="relative flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-serif text-base font-bold text-blanco-gold-light">
                    Blanco Support
                  </p>
                  <span className="flex items-center gap-1 rounded-full bg-blanco-mint/20 px-2 py-0.5 text-[10px] font-medium text-blanco-mint-light">
                    <span className="size-1.5 animate-pulse rounded-full bg-blanco-mint-light" />
                    Online
                  </span>
                </div>
                <p className="font-display text-[11px] text-cream/70">
                  We typically reply in a few minutes
                </p>
              </div>
              <button
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="relative rounded-full p-1.5 text-cream/70 transition-colors hover:bg-blanco-gold/10 hover:text-blanco-gold-light"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* ---- Messages ---- */}
            <div
              ref={scrollRef}
              className="custom-scrollbar flex-1 space-y-3 overflow-y-auto bg-[#FBF7EF] px-3.5 py-4"
            >
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={cn(
                    "flex",
                    m.from === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm",
                      m.from === "user"
                        ? "rounded-br-md bg-gradient-to-br from-blanco-gold to-blanco-gold-dark text-[#3D2E22]"
                        : "rounded-bl-md border border-blanco-mint/40 bg-white text-[#3D2E22]"
                    )}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}

              {/* typing indicator */}
              <AnimatePresence>
                {typing && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-blanco-mint/40 bg-white px-4 py-3 shadow-sm">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="size-2 animate-bounce rounded-full bg-blanco-gold/70"
                          style={{
                            animationDelay: `${i * 0.15}s`,
                            animationDuration: "0.9s",
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ---- Quick replies ---- */}
            {messages.length <= 2 && (
              <div className="flex flex-wrap gap-2 border-t border-blanco-gold/15 bg-[#FBF7EF] px-3.5 pt-3">
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q.key}
                    onClick={() => onQuick(q.key)}
                    className="group inline-flex items-center gap-1.5 rounded-full border border-blanco-gold/40 bg-white px-3 py-1.5 text-xs font-medium text-blanco-gold-dark transition-all hover:border-blanco-gold hover:bg-blanco-mint/15 hover:shadow-[0_0_14px_rgba(168,216,200,0.4)]"
                  >
                    <q.icon className="size-3.5 text-blanco-gold" />
                    {q.label}
                    <ChevronRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            )}

            {/* ---- Input ---- */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-blanco-gold/15 bg-white px-3 py-2.5"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message…"
                className="flex-1 rounded-full border border-blanco-gold/25 bg-[#FBF7EF] px-4 py-2.5 text-sm text-[#3D2E22] outline-none transition-colors placeholder:text-[#8A7866] focus:border-blanco-gold focus:ring-2 focus:ring-blanco-gold/20"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full text-[#3D2E22] transition-all",
                  "disabled:cursor-not-allowed disabled:opacity-40",
                  "hover:scale-105 hover:shadow-[0_0_18px_rgba(212,175,55,0.55)]"
                )}
                style={{
                  background:
                    "linear-gradient(135deg, #B8941F 0%, #D4AF37 40%, #F4D977 100%)",
                }}
              >
                <Send className="size-4" />
              </button>
            </form>

            {/* ---- Footer mini ---- */}
            <div className="flex items-center justify-center gap-1.5 bg-white px-3 pb-2.5 text-[10px] text-[#8A7866]">
              <Phone className="size-3 text-blanco-gold" />
              Or call us: +92 300 1234567
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default FloatingChat;
