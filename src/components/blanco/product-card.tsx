"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Star, Quote, ChevronRight, BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { StarRating } from "@/components/blanco/star-rating";
import { useCart } from "@/lib/cart-store";
import { toast } from "sonner";
import type { Product, ProductReview } from "@/lib/data/products";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface ProductCardProps {
  product: Product;
  onOpenReviews?: (product: Product) => void;
  compact?: boolean;
}

/**
 * The signature Blanco product card:
 * - Mint-green card with gold gradient border
 * - Product image, name, description
 * - Dynamic star rating with partial fill + review count
 * - 2 cascading review slots that cycle through product reviews
 * - Big prominent Add to Cart button + price
 */
export function ProductCard({ product, onOpenReviews, compact = false }: ProductCardProps) {
  const addItem = useCart((s) => s.addItem);
  const [reviewIndex, setReviewIndex] = useState(0);

  const reviews = product.reviews;
  const hasReviews = reviews.length > 0;

  // Cascading reviews: advance every 4 seconds
  useEffect(() => {
    if (!hasReviews || reviews.length <= 2) return;
    const interval = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [hasReviews, reviews.length]);

  const handleAddToCart = useCallback(() => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success(`${product.name} added to cart!`, {
      description: "View your cart to checkout.",
    });
  }, [addItem, product]);

  // Get the 2 reviews to show in cascading slots
  const slot1Review = hasReviews ? reviews[reviewIndex % reviews.length] : null;
  const slot2Review =
    hasReviews && reviews.length > 1
      ? reviews[(reviewIndex + 1) % reviews.length]
      : null;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative h-full"
    >
      {/* Glow on hover */}
      <div className="absolute -inset-1 bg-gradient-to-br from-blanco-gold/30 via-blanco-mint/20 to-blanco-gold/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative h-full flex flex-col rounded-3xl overflow-hidden bg-gradient-to-br from-blanco-mint-light via-blanco-mint to-blanco-mint-dark p-[1.5px]">
        {/* Gold gradient border via mask */}
        <div
          className="absolute inset-0 rounded-3xl p-[1.5px]"
          style={{
            background: "linear-gradient(135deg, #B8941F 0%, #F4D977 30%, #D4AF37 50%, #F4D977 70%, #B8941F 100%)",
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            pointerEvents: "none",
          }}
        />

        <div className="relative h-full flex flex-col rounded-[22px] bg-gradient-to-br from-white/90 via-blanco-mint-light/60 to-blanco-mint/40 backdrop-blur-sm">
          {/* Image section */}
          <div className="relative p-3">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-inner">
              {/* Gold ring */}
              <div className="absolute inset-0 rounded-2xl ring-2 ring-blanco-gold/40 z-10 pointer-events-none" />

              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Badges */}
              <div className="absolute top-2 left-2 z-20 flex flex-col gap-1.5">
                {product.bestSeller && (
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-blanco-gold-dark to-blanco-gold text-white shadow-lg flex items-center gap-1">
                    <Star size={10} fill="currentColor" /> Bestseller
                  </span>
                )}
                {product.oldPrice && (
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-500 text-white shadow-lg">
                    -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                  </span>
                )}
              </div>

              {/* Subtle shine overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-white/20 pointer-events-none" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col px-4 pb-4">
            {/* Category + subcategory */}
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-blanco-gold-dark">
                {product.subCategory}
              </span>
              <span className="text-blanco-gold/40">•</span>
              <span className="text-[10px] text-muted-foreground capitalize">
                {product.category}
              </span>
            </div>

            {/* Name */}
            <h3 className="font-serif font-bold text-lg text-blanco-cocoa leading-tight line-clamp-1">
              {product.name}
            </h3>

            {/* Description */}
            <p className="text-sm text-blanco-cocoa/70 font-display leading-snug line-clamp-2 mt-1 min-h-[2.5rem]">
              {product.description}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-2.5">
              <StarRating rating={product.rating} size={15} showValue />
              <span className="text-xs text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Cascading Reviews */}
            {hasReviews && (
              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-blanco-cocoa/60 flex items-center gap-1">
                    <Quote size={11} className="text-blanco-gold" /> Customer Reviews
                  </span>
                  <button
                    onClick={() => onOpenReviews?.(product)}
                    className="text-[10px] font-medium text-blanco-gold-dark hover:text-blanco-gold flex items-center gap-0.5 transition-colors"
                  >
                    View all <ChevronRight size={11} />
                  </button>
                </div>

                <div className="space-y-1.5 min-h-[68px]">
                  <CascadingReviewSlot
                    review={slot1Review}
                    onOpenReviews={() => onOpenReviews?.(product)}
                  />
                  {slot2Review && (
                    <CascadingReviewSlot
                      review={slot2Review}
                      onOpenReviews={() => onOpenReviews?.(product)}
                      dimmed
                    />
                  )}
                </div>
              </div>
            )}

            {/* Price + Add to cart */}
            <div className="mt-auto pt-3">
              <div className="flex items-end justify-between mb-2.5">
                <div className="flex flex-col">
                  {product.oldPrice && (
                    <span className="text-xs text-muted-foreground line-through">
                      Rs. {product.oldPrice}
                    </span>
                  )}
                  <span className="font-serif font-bold text-2xl text-gold-gradient leading-none">
                    Rs. {product.price}
                  </span>
                </div>
                <span className="text-[10px] text-muted-foreground mb-1">
                  incl. all taxes
                </span>
              </div>

              {/* Big prominent Add to Cart button */}
              <button
                onClick={handleAddToCart}
                className="relative w-full overflow-hidden rounded-xl py-3 px-4 font-semibold text-sm text-blanco-cocoa transition-all duration-300 group/btn"
              >
                {/* Gold gradient bg */}
                <span className="absolute inset-0 bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light" />
                {/* Shine sweep */}
                <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                <span className="relative flex items-center justify-center gap-2">
                  <Plus size={18} strokeWidth={2.5} />
                  Add to Cart
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * A single cascading review slot with animated transitions.
 */
function CascadingReviewSlot({
  review,
  onOpenReviews,
  dimmed = false,
}: {
  review: ProductReview | null;
  onOpenReviews: () => void;
  dimmed?: boolean;
}) {
  if (!review) return null;

  return (
    <motion.button
      onClick={onOpenReviews}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: dimmed ? 0.55 : 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "w-full text-left rounded-lg bg-white/70 backdrop-blur-sm border border-blanco-gold/20 px-2.5 py-1.5 hover:bg-white hover:border-blanco-gold/50 transition-all duration-300 group/review"
      )}
    >
      <div className="flex items-start gap-1.5">
        <Avatar className="w-5 h-5 flex-shrink-0 mt-0.5">
          <AvatarFallback className="bg-gradient-to-br from-blanco-gold to-blanco-gold-dark text-white text-[9px] font-bold">
            {review.authorName.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-semibold text-blanco-cocoa truncate">
              {review.authorName}
            </span>
            {review.verified && (
              <BadgeCheck size={11} className="text-blanco-gold flex-shrink-0" fill="currentColor" stroke="white" strokeWidth={1.5} />
            )}
            <div className="ml-auto flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={7}
                  className={
                    s <= Math.round(review.rating)
                      ? "text-blanco-gold fill-blanco-gold"
                      : "text-blanco-gold/20"
                  }
                />
              ))}
            </div>
          </div>
          <p className="text-[10px] text-blanco-cocoa/70 font-display leading-tight line-clamp-1 mt-0.5 group-hover/review:text-blanco-cocoa transition-colors">
            {review.comment}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
