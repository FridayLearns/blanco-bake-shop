"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  size?: number;
  className?: string;
  showValue?: boolean;
  reviewCount?: number;
}

/**
 * Dynamic star rating with partial fill support.
 * Each star can be partially filled based on the rating value (e.g. 4.5 = 4 full + 1 half).
 */
export function StarRating({
  rating,
  size = 16,
  className,
  showValue = false,
  reviewCount,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.25 && rating - fullStars < 0.75;
  const roundUp = rating - fullStars >= 0.75;
  const totalFull = fullStars + (roundUp ? 1 : 0);
  const halfIndex = hasHalf ? totalFull : -1;

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          const isFull = i < totalFull;
          const isHalf = i === halfIndex;
          const fillPercent = isFull ? 100 : isHalf ? (rating - fullStars) * 100 : 0;

          return (
            <div key={i} className="relative" style={{ width: size, height: size }}>
              {/* Empty star (background) */}
              <Star
                size={size}
                className="absolute inset-0 text-blanco-gold/25"
                fill="currentColor"
                strokeWidth={0}
              />
              {/* Filled star with clip */}
              {fillPercent > 0 && (
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${fillPercent}%` }}
                >
                  <Star
                    size={size}
                    className="text-blanco-gold drop-shadow-[0_0_3px_rgba(212,175,55,0.5)]"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-blanco-cocoa">
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className="text-xs text-muted-foreground">({reviewCount})</span>
      )}
    </div>
  );
}
