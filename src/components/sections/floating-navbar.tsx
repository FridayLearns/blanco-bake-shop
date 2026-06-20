"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, ShoppingBag, Menu, ArrowRight, Heart, Sparkles, ChevronDown, Wheat, Croissant, Cake, Cookie, Sandwich, Candy, ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose, SheetFooter,
} from "@/components/ui/sheet";
import { BlancoMonogram, BlancoWordmark } from "@/components/blanco/logo";
import { useCart } from "@/lib/cart-store";
import { useCartUI } from "@/components/providers/cart-provider";
import { useWishlist } from "@/lib/wishlist-store";
import { useUI } from "@/lib/ui-store";
import { useRouter, type ViewId } from "@/lib/router/store";
import { categories } from "@/lib/data/products";
import { cn } from "@/lib/utils";

interface NavLink {
  label: string;
  view: ViewId;
  num: string;
  hasDropdown?: boolean;
}

const NAV_LINKS: NavLink[] = [
  { label: "Home", view: "home", num: "01" },
  { label: "Shop", view: "shop", num: "02", hasDropdown: true },
  { label: "Our Story", view: "story", num: "03" },
  { label: "Journal", view: "journal", num: "04" },
  { label: "Classes", view: "classes", num: "05" },
  { label: "Contact", view: "contact", num: "06" },
];

// Views whose hero section is a dark cocoa band — navbar text must go light there.
const DARK_HERO_VIEWS: ViewId[] = ["story", "journal", "classes", "contact"];

// Icon map for category dropdown
const CAT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Wheat, Croissant, Cake, Cookie, Sandwich, Candy,
};

const emptySubscribe = () => () => {};
const getMountedClient = () => true;
const getMountedServer = () => false;
function useMounted() {
  return useSyncExternalStore(emptySubscribe, getMountedClient, getMountedServer);
}

export function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const mounted = useMounted();

  const itemCount = useCart((s) => s.totalItems());
  const { openCart } = useCartUI();
  const wishCount = useWishlist((s) => s.count());
  const { toggleSearch } = useUI();
  const navigate = useRouter((s) => s.navigate);
  const currentView = useRouter((s) => s.view);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard shortcut for search (Cmd/Ctrl + K)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleSearch]);

  const displayCart = mounted ? itemCount : 0;
  const displayWish = mounted ? wishCount : 0;
  const cartLabel = displayCart > 99 ? "99+" : String(displayCart);

  const go = useCallback(
    (view: ViewId, params?: Record<string, string>) => {
      setMobileOpen(false);
      setShopOpen(false);
      navigate(view, params);
    },
    [navigate]
  );

  // ── Theme logic ──────────────────────────────────────────────
  // overDark = navbar sits on top of a dark cocoa hero (not yet scrolled).
  const overDark = !scrolled && DARK_HERO_VIEWS.includes(currentView);

  // Navbar shell classes — always frosted/blur so content behind never intermingles.
  const shellClass = cn(
    "pointer-events-auto flex items-center justify-between gap-3 transition-all duration-500 ease-out backdrop-blur-xl",
    scrolled
      ? "glass mt-3 rounded-2xl px-4 sm:px-5 py-2.5 shadow-[0_12px_40px_-10px_rgba(212,175,55,0.35),0_4px_14px_rgba(74,55,40,0.07)] border border-blanco-gold/30"
      : overDark
        ? "mt-3 rounded-2xl px-4 sm:px-5 py-2.5 bg-blanco-cocoa/45 border border-blanco-gold/25 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.4)]"
        : "mt-3 rounded-2xl px-4 sm:px-5 py-2.5 bg-blanco-cream/55 border border-blanco-gold/15 shadow-[0_6px_24px_-12px_rgba(74,55,40,0.18)]"
  );

  // Text color tokens that adapt to the shell.
  const textBase = scrolled || !overDark ? "text-blanco-cocoa" : "text-blanco-cream";
  const textMuted = scrolled || !overDark ? "text-blanco-cocoa/70 hover:text-blanco-cocoa" : "text-blanco-cream/80 hover:text-blanco-cream";
  const textActive = "text-blanco-gold-dark";
  const iconBtnClass = cn(
    "relative rounded-full hover:bg-blanco-gold/12",
    scrolled || !overDark ? "text-blanco-cocoa/70 hover:text-blanco-gold" : "text-blanco-cream/85 hover:text-blanco-gold-light"
  );

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className="fixed top-0 inset-x-0 z-50 pointer-events-none"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-5 md:px-8">
        <nav className={shellClass}>
          {/* Left — Logo */}
          <button
            type="button"
            onClick={() => go("home")}
            className="group flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blanco-gold/40 focus-visible:ring-offset-2 focus-visible:ring-offset-blanco-cream"
            aria-label="Blanco Bake Shop — home"
          >
            <span className="transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_14px_rgba(212,175,55,0.85)] inline-flex">
              <BlancoMonogram size={scrolled ? 34 : 38} />
            </span>
            <BlancoWordmark className="hidden sm:flex" />
          </button>

          {/* Center — desktop nav */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const active = currentView === link.view;
              return (
                <li
                  key={link.view}
                  className="relative"
                  onMouseEnter={() => link.hasDropdown && setShopOpen(true)}
                  onMouseLeave={() => link.hasDropdown && setShopOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => go(link.view)}
                    className={cn(
                      "group relative px-3 xl:px-3.5 py-2 text-sm font-medium tracking-wide transition-colors flex items-center gap-1",
                      active ? textActive : textMuted
                    )}
                  >
                    {link.label}
                    {link.hasDropdown && (
                      <ChevronDown className={cn("size-3.5 transition-transform duration-300", shopOpen && "rotate-180")} />
                    )}
                    <span
                      className={cn(
                        "pointer-events-none absolute left-3 right-3 -bottom-0.5 h-[1.5px] origin-center bg-gradient-to-r from-transparent via-blanco-gold to-transparent transition-transform duration-300",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </button>

                  {/* Shop category dropdown */}
                  {link.hasDropdown && (
                    <AnimatePresence>
                      {shopOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px]"
                        >
                          <div className="glass-white rounded-2xl p-2 shadow-[0_24px_60px_-18px_rgba(74,55,40,0.45)] border border-blanco-gold/25">
                            <div className="px-3 py-2 flex items-center justify-between">
                              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blanco-gold-dark">
                                Browse the counter
                              </span>
                              <button
                                onClick={() => go("shop")}
                                className="flex items-center gap-1 text-[11px] font-medium text-blanco-cocoa/60 hover:text-blanco-gold transition-colors"
                              >
                                All products <ArrowUpRight className="size-3" />
                              </button>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              {categories.map((c) => {
                                const Icon = CAT_ICONS[c.icon] ?? Wheat;
                                return (
                                  <button
                                    key={c.id}
                                    onClick={() => go("shop", { cat: c.slug })}
                                    className="group flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-blanco-gold/10"
                                  >
                                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blanco-gold/15 to-blanco-gold/5 text-blanco-gold-dark ring-1 ring-blanco-gold/20 transition-transform group-hover:scale-105">
                                      <Icon className="size-4" />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block text-sm font-medium text-blanco-cocoa leading-tight">{c.name}</span>
                                      <span className="block text-[10px] text-blanco-cocoa/50 truncate">{c.subCategories.length} kinds</span>
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                            <button
                              onClick={() => go("custom")}
                              className="mt-1 w-full flex items-center gap-2.5 rounded-xl px-3 py-3 text-left bg-gradient-to-r from-blanco-gold/12 to-transparent hover:from-blanco-gold/20 transition-colors border-t border-blanco-gold/15"
                            >
                              <Sparkles className="size-4 text-blanco-gold-dark" />
                              <span className="flex-1">
                                <span className="block text-sm font-semibold text-blanco-cocoa leading-tight">Custom Celebration Cake</span>
                                <span className="block text-[10px] text-blanco-cocoa/55">Design to order · 72hr lead time</span>
                              </span>
                              <ArrowRight className="size-3.5 text-blanco-gold-dark" />
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right — actions */}
          <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSearch}
              className={cn("rounded-full", iconBtnClass)}
              aria-label="Search (Cmd+K)"
            >
              <Search className="size-[18px]" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => useWishlist.getState().open()}
              className={cn("relative", iconBtnClass)}
              aria-label={`Wishlist, ${displayWish} items`}
            >
              <Heart className="size-[18px]" />
              <AnimatePresence>
                {displayWish > 0 && (
                  <motion.span
                    key={displayWish}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 22 }}
                    className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-gradient-to-br from-blanco-rose to-[#c97d8a] text-[10px] font-bold text-white ring-2 ring-white"
                  >
                    {displayWish}
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={openCart}
              className={cn("relative", iconBtnClass)}
              aria-label={`Open cart, ${displayCart} items`}
            >
              <ShoppingBag className="size-[18px]" />
              <AnimatePresence>
                {displayCart > 0 && (
                  <motion.span
                    key={displayCart}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 22 }}
                    className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-gradient-to-br from-blanco-gold-light via-blanco-gold to-blanco-gold-dark text-[10px] font-bold text-white shadow-[0_0_10px_rgba(212,175,55,0.7)] ring-2 ring-white"
                  >
                    {cartLabel}
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>

            <Button
              onClick={() => go("custom")}
              className="hidden sm:inline-flex group relative h-9 ml-1 overflow-hidden rounded-full bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white px-4 text-sm shadow-[0_4px_16px_-4px_rgba(212,175,55,0.6)] hover:shadow-[0_6px_22px_-4px_rgba(212,175,55,0.8)] transition-all hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
              <Sparkles className="size-3.5 mr-1.5 relative" />
              <span className="relative font-medium tracking-wide">Custom Cake</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(true)}
              className={cn("lg:hidden rounded-full", iconBtnClass)}
              aria-label="Open navigation menu"
            >
              <Menu className="size-[20px]" />
            </Button>
          </div>
        </nav>
      </div>

      {/* Mobile menu sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="right"
          className="w-[86vw] sm:w-96 p-0 gap-0 bg-blanco-cream border-blanco-gold/30 flex flex-col [&>button]:hidden"
        >
          <SheetHeader className="px-6 pt-6 pb-4 border-b border-blanco-gold/20 space-y-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BlancoMonogram size={32} />
                <SheetTitle className="font-serif text-2xl text-gold-gradient leading-none">
                  Menu
                </SheetTitle>
              </div>
              <SheetClose asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full hover:bg-blanco-gold/10 text-blanco-cocoa/70 hover:text-blanco-cocoa"
                  aria-label="Close menu"
                >
                  <span aria-hidden className="text-2xl leading-none -mt-1">×</span>
                </Button>
              </SheetClose>
            </div>
          </SheetHeader>

          <nav className="flex-1 overflow-y-auto custom-scrollbar px-3 py-4">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => {
                const active = currentView === link.view;
                return (
                  <li key={link.view}>
                    <button
                      type="button"
                      onClick={() => go(link.view)}
                      className={cn(
                        "group w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-left transition-all duration-300 hover:pl-5",
                        active
                          ? "bg-blanco-gold/15 text-blanco-gold-dark"
                          : "text-blanco-cocoa hover:bg-blanco-gold/8"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[11px] font-mono text-blanco-gold/70 tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-serif text-lg leading-none">{link.label}</span>
                      </span>
                      <ArrowRight className="size-4 text-blanco-gold opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Shop categories quick-nav */}
            <div className="mt-4 rounded-2xl border border-blanco-gold/20 bg-white/60 p-3">
              <div className="flex items-center justify-between px-1 mb-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blanco-gold-dark">
                  Shop by category
                </span>
                <button
                  onClick={() => go("shop")}
                  className="text-[11px] font-medium text-blanco-cocoa/55 hover:text-blanco-gold"
                >
                  All
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1">
                {categories.map((c) => {
                  const Icon = CAT_ICONS[c.icon] ?? Wheat;
                  return (
                    <button
                      key={c.id}
                      onClick={() => go("shop", { cat: c.slug })}
                      className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-left hover:bg-blanco-gold/10 transition-colors"
                    >
                      <Icon className="size-4 text-blanco-gold-dark shrink-0" />
                      <span className="text-sm text-blanco-cocoa truncate">{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-blanco-gold/25 bg-gradient-to-br from-white to-blanco-cream-deep p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <Sparkles className="size-4 text-blanco-gold" />
                <span className="font-serif text-lg text-blanco-cocoa">Custom Celebration Cakes</span>
              </div>
              <p className="text-xs text-blanco-cocoa/60 mb-3 leading-relaxed">
                Build your dream cake — tiers, flavours, message & delivery. 72-hour lead time.
              </p>
              <Button
                onClick={() => go("custom")}
                className="w-full h-10 rounded-xl bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white shadow-[0_4px_16px_-4px_rgba(212,175,55,0.6)]"
              >
                Start your order
                <ArrowRight className="size-4 ml-1" />
              </Button>
            </div>
          </nav>

          <SheetFooter className="border-t border-blanco-gold/20 bg-white/50 px-6 py-5 gap-2">
            <Button
              onClick={() => {
                setMobileOpen(false);
                setTimeout(() => openCart(), 260);
              }}
              className="group h-12 w-full rounded-xl bg-gradient-to-r from-blanco-cocoa to-blanco-cocoa-light text-white shadow-[0_6px_20px_-4px_rgba(74,55,40,0.6)] hover:-translate-y-0.5 transition-all"
            >
              <ShoppingBag className="size-4" />
              View Cart{displayCart > 0 ? ` (${displayCart})` : ""}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </motion.header>
  );
}

export default FloatingNavbar;
