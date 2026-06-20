"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  X,
  ArrowRight,
  ShoppingBasket,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useCart, type CartItem } from "@/lib/cart-store";
import { useCartUI } from "@/components/providers/cart-provider";
import { useRouter } from "@/lib/router/store";
import { toast } from "sonner";

const formatPKR = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

export function CartDrawer() {
  const items = useCart((s) => s.items);
  const updateQuantity = useCart((s) => s.updateQuantity);
  const removeItem = useCart((s) => s.removeItem);
  const totalPrice = useCart((s) => s.totalPrice());
  const { isOpen, closeCart } = useCartUI();
  const navigate = useRouter((s) => s.navigate);
  const [notes, setNotes] = useState("");

  const isEmpty = items.length === 0;
  const subtotal = totalPrice;
  const freeDeliveryThreshold = 5000;
  const qualifiesFreeDelivery = subtotal >= freeDeliveryThreshold;
  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);

  const handleBrowse = () => {
    closeCart();
    setTimeout(() => navigate("shop"), 320);
  };

  const handleContinue = () => {
    closeCart();
  };

  const handleCheckout = () => {
    toast.success("Order placed! 🎉", {
      description: `A confirmation has been sent. We'll bake it fresh for ${formatPKR(subtotal)}.`,
    });
    closeCart();
  };

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeCart();
      }}
    >
      <SheetContent
        side="right"
        className="w-full sm:max-w-md p-0 gap-0 bg-blanco-cream border-blanco-gold/30 flex flex-col [&>button]:hidden"
      >
        {/* Header */}
        <SheetHeader className="px-6 pt-6 pb-4 space-y-0 border-b border-blanco-gold/20 bg-white/55 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-blanco-gold/30 blur-md rounded-full" />
                <ShoppingBag className="relative size-6 text-blanco-gold" />
              </div>
              <div>
                <SheetTitle className="font-serif text-2xl text-blanco-cocoa leading-none">
                  Your Cart
                </SheetTitle>
                <p className="text-[11px] text-blanco-cocoa/55 mt-1.5 tracking-wide uppercase font-display">
                  {isEmpty
                    ? "No items yet"
                    : `${items.length} ${items.length === 1 ? "item" : "items"} selected`}
                </p>
              </div>
            </div>
            <SheetClose asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full hover:bg-blanco-mint/30 text-blanco-cocoa/70 hover:text-blanco-cocoa"
                aria-label="Close cart"
              >
                <X className="size-5" />
              </Button>
            </SheetClose>
          </div>
        </SheetHeader>

        {/* Body */}
        {isEmpty ? (
          <EmptyCart onBrowse={handleBrowse} />
        ) : (
          <div className="flex-1 overflow-y-auto custom-scrollbar px-5 py-4 space-y-3">
            {/* Free delivery progress */}
            <div
              className={`rounded-xl px-4 py-2.5 text-xs flex items-center gap-2 ${
                qualifiesFreeDelivery
                  ? "bg-blanco-mint/25 text-blanco-cocoa"
                  : "bg-blanco-gold/10 text-blanco-cocoa/80"
              }`}
            >
              <Sparkles className="size-3.5 text-blanco-gold shrink-0" />
              {qualifiesFreeDelivery ? (
                <span>
                  You&apos;ve unlocked <strong>free delivery</strong> on this
                  order!
                </span>
              ) : (
                <span>
                  Add <strong>{formatPKR(remainingForFreeDelivery)}</strong> more
                  for free delivery
                </span>
              )}
            </div>

            <AnimatePresence initial={false}>
              {items.map((item) => (
                <CartLineItem
                  key={item.id}
                  item={item}
                  onUpdate={(qty) => updateQuantity(item.id, qty)}
                  onRemove={() => removeItem(item.id)}
                />
              ))}
            </AnimatePresence>

            {/* Order notes */}
            <div className="pt-3">
              <label
                htmlFor="order-notes"
                className="block text-[11px] font-medium tracking-[0.15em] text-blanco-cocoa/60 uppercase mb-2 font-display"
              >
                Order Notes{" "}
                <span className="text-blanco-cocoa/40 normal-case tracking-normal lowercase">
                  (optional)
                </span>
              </label>
              <Textarea
                id="order-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Special instructions, gift message, delivery time..."
                className="bg-white/70 border-blanco-gold/20 focus-visible:border-blanco-gold focus-visible:ring-blanco-gold/20 min-h-[72px] resize-none text-sm text-blanco-cocoa placeholder:text-blanco-cocoa/40"
              />
            </div>
          </div>
        )}

        {/* Footer */}
        {!isEmpty && (
          <SheetFooter className="border-t border-blanco-gold/20 bg-white/65 backdrop-blur-md px-6 pt-5 pb-6 gap-3">
            <div className="space-y-2 mb-1">
              <div className="flex justify-between text-sm text-blanco-cocoa/70">
                <span>Subtotal</span>
                <span className="font-medium text-blanco-cocoa">
                  {formatPKR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-sm text-blanco-cocoa/70">
                <span>Delivery</span>
                <span className="font-medium text-blanco-cocoa">
                  {qualifiesFreeDelivery ? (
                    <span className="text-blanco-mint-deep">FREE</span>
                  ) : (
                    "Calculated at checkout"
                  )}
                </span>
              </div>
              <Separator className="my-2 bg-blanco-gold/20" />
              <div className="flex justify-between items-baseline">
                <span className="font-serif text-lg text-blanco-cocoa">
                  Total
                </span>
                <span className="font-serif text-2xl text-gold-gradient font-bold">
                  {formatPKR(subtotal)}
                </span>
              </div>
            </div>

            <Button
              onClick={handleCheckout}
              className="group relative h-12 w-full overflow-hidden rounded-xl bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white shadow-[0_6px_20px_-4px_rgba(212,175,55,0.6)] hover:shadow-[0_8px_28px_-4px_rgba(212,175,55,0.75)] transition-all hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
              <span className="relative flex items-center justify-center gap-2 font-medium tracking-wide">
                Checkout
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={handleContinue}
                className="text-sm text-blanco-cocoa/60 hover:text-blanco-gold transition-colors py-1 font-display tracking-wide"
              >
                ← Continue Shopping
              </button>
              <span className="flex items-center gap-1.5 text-[10px] text-blanco-cocoa/45">
                <ShieldCheck className="size-3 text-blanco-mint-deep" />
                Secure checkout
              </span>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}

interface CartLineItemProps {
  item: CartItem;
  onUpdate: (qty: number) => void;
  onRemove: () => void;
}

function CartLineItem({ item, onUpdate, onRemove }: CartLineItemProps) {
  const lineTotal = item.price * item.quantity;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0, padding: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="overflow-hidden"
    >
      <div className="flex gap-3 p-3 rounded-2xl bg-white/70 border border-blanco-gold/15 hover:border-blanco-gold/35 hover:shadow-[0_4px_16px_-6px_rgba(212,175,55,0.25)] transition-all">
        {/* Image */}
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-blanco-gold/40 shadow-sm bg-blanco-mint/10">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h4 className="font-serif text-base leading-tight text-blanco-cocoa truncate">
                {item.name}
              </h4>
              <p className="text-[11px] text-blanco-cocoa/55 mt-0.5 tracking-wide">
                {formatPKR(item.price)} each
              </p>
            </div>
            <button
              type="button"
              onClick={onRemove}
              className="shrink-0 p-1.5 rounded-lg text-blanco-cocoa/40 hover:text-destructive hover:bg-destructive/10 transition-colors"
              aria-label={`Remove ${item.name} from cart`}
            >
              <Trash2 className="size-4" />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 rounded-full border border-blanco-gold/30 bg-blanco-cream/60 p-0.5">
              <button
                type="button"
                onClick={() => onUpdate(item.quantity - 1)}
                className="w-7 h-7 flex items-center justify-center rounded-full text-blanco-cocoa/70 hover:bg-blanco-gold/15 hover:text-blanco-gold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label={`Decrease ${item.name} quantity`}
                disabled={item.quantity <= 1}
              >
                <Minus className="size-3.5" />
              </button>
              <span className="min-w-[26px] text-center text-sm font-semibold text-blanco-cocoa tabular-nums select-none">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => onUpdate(item.quantity + 1)}
                className="w-7 h-7 flex items-center justify-center rounded-full text-blanco-cocoa/70 hover:bg-blanco-gold/15 hover:text-blanco-gold transition-colors"
                aria-label={`Increase ${item.name} quantity`}
              >
                <Plus className="size-3.5" />
              </button>
            </div>
            <span className="font-serif text-base font-semibold text-blanco-cocoa tabular-nums">
              {formatPKR(lineTotal)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function EmptyCart({ onBrowse }: { onBrowse: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-8 py-12">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative mb-6"
      >
        <div className="absolute inset-0 bg-blanco-mint/30 blur-2xl rounded-full" />
        <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-blanco-mint-light to-blanco-mint-dark flex items-center justify-center border-2 border-blanco-gold/40 shadow-[0_8px_30px_-8px_rgba(168,216,200,0.6)]">
          <ShoppingBasket className="size-10 text-blanco-cocoa/70" />
        </div>
        <Sparkles className="absolute -top-1 -right-1 size-5 text-blanco-gold animate-sparkle" />
        <Sparkles
          className="absolute bottom-1 -left-2 size-3 text-blanco-gold/80 animate-sparkle"
          style={{ animationDelay: "0.8s" }}
        />
      </motion.div>

      <h3 className="font-serif text-2xl text-blanco-cocoa mb-2">
        Your cart is empty
      </h3>
      <p className="text-sm text-blanco-cocoa/60 max-w-xs mb-7 leading-relaxed">
        Discover our freshly baked artisan goods — from buttery croissants to
        decadent cakes, baked fresh every dawn.
      </p>

      <Button
        onClick={onBrowse}
        className="group h-11 px-6 rounded-xl bg-gradient-to-r from-blanco-mint-dark to-blanco-mint text-white shadow-[0_6px_20px_-6px_rgba(127,187,160,0.6)] hover:shadow-[0_8px_28px_-6px_rgba(127,187,160,0.75)] hover:-translate-y-0.5 transition-all"
      >
        Browse our catalogue
        <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
      </Button>
    </div>
  );
}

export default CartDrawer;
