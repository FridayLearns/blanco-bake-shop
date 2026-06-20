"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart, Trash2, ShoppingBag, X, ArrowRight } from "lucide-react";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose, SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/lib/wishlist-store";
import { useCart } from "@/lib/cart-store";
import { useRouter } from "@/lib/router/store";
import { toast } from "sonner";

const formatPKR = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

export function WishlistDrawer() {
  const items = useWishlist((s) => s.items);
  const isOpen = useWishlist((s) => s.isOpen);
  const close = useWishlist((s) => s.close);
  const remove = useWishlist((s) => s.remove);
  const clear = useWishlist((s) => s.clear);
  const addItem = useCart((s) => s.addItem);
  const navigate = useRouter((s) => s.navigate);

  const isEmpty = items.length === 0;

  const moveToCart = (item: (typeof items)[number]) => {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image });
    remove(item.id);
    toast.success(`${item.name} moved to cart`);
  };

  const goShop = () => {
    close();
    navigate("shop");
  };

  return (
    <Sheet open={isOpen} onOpenChange={(o) => { if (!o) close(); }}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md p-0 gap-0 bg-blanco-cream border-blanco-gold/30 flex flex-col [&>button]:hidden"
      >
        <SheetHeader className="px-6 pt-6 pb-4 space-y-0 border-b border-blanco-gold/20 bg-white/55 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-blanco-rose/40 blur-md rounded-full" />
                <Heart className="relative size-6 text-blanco-rose fill-blanco-rose/60" />
              </div>
              <div>
                <SheetTitle className="font-serif text-2xl text-blanco-cocoa leading-none">
                  Wishlist
                </SheetTitle>
                <p className="text-[11px] text-blanco-cocoa/55 mt-1.5 tracking-wide uppercase font-display">
                  {isEmpty ? "No saved items" : `${items.length} saved`}
                </p>
              </div>
            </div>
            <SheetClose asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full hover:bg-blanco-gold/10 text-blanco-cocoa/70"
                aria-label="Close wishlist"
              >
                <X className="size-5" />
              </Button>
            </SheetClose>
          </div>
        </SheetHeader>

        {isEmpty ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8 py-12">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative mb-6"
            >
              <div className="absolute inset-0 bg-blanco-rose/25 blur-2xl rounded-full" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-blanco-rose/40 to-blanco-peach flex items-center justify-center border-2 border-blanco-gold/30">
                <Heart className="size-10 text-blanco-cocoa/50" />
              </div>
            </motion.div>
            <h3 className="font-serif text-2xl text-blanco-cocoa mb-2">No saved treats yet</h3>
            <p className="text-sm text-blanco-cocoa/60 max-w-xs mb-7 leading-relaxed">
              Tap the heart on any product to save it here for later.
            </p>
            <Button
              onClick={goShop}
              className="h-11 px-6 rounded-xl bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white hover:-translate-y-0.5 transition-all"
            >
              Browse the shop
              <ArrowRight className="size-4 ml-1" />
            </Button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto custom-scrollbar px-5 py-4 space-y-3">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0, padding: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="flex gap-3 p-3 rounded-2xl bg-white/70 border border-blanco-gold/15 hover:border-blanco-gold/35 transition-all">
                    <button
                      onClick={() => { close(); navigate("product", { id: item.slug }); }}
                      className="shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 border-blanco-gold/40 bg-blanco-cream"
                      aria-label={`View ${item.name}`}
                    >
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                    </button>
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="font-serif text-base leading-tight text-blanco-cocoa truncate">{item.name}</h4>
                          <p className="text-[11px] text-blanco-cocoa/55 mt-0.5">{formatPKR(item.price)}</p>
                        </div>
                        <button
                          onClick={() => remove(item.id)}
                          className="shrink-0 p-1.5 rounded-lg text-blanco-cocoa/40 hover:text-destructive hover:bg-destructive/10 transition-colors"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => moveToCart(item)}
                        className="self-start h-8 rounded-full bg-blanco-cocoa text-white hover:bg-blanco-cocoa-light px-3 text-xs"
                      >
                        <ShoppingBag className="size-3.5 mr-1" />
                        Move to cart
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {!isEmpty && (
          <SheetFooter className="border-t border-blanco-gold/20 bg-white/65 backdrop-blur-md px-6 pt-4 pb-5 gap-2">
            <Button
              onClick={clear}
              variant="ghost"
              className="text-blanco-cocoa/60 hover:text-destructive"
            >
              Clear all
            </Button>
            <Button
              onClick={goShop}
              className="flex-1 h-11 rounded-xl bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white hover:-translate-y-0.5 transition-all"
            >
              Continue shopping
              <ArrowRight className="size-4 ml-1" />
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default WishlistDrawer;
