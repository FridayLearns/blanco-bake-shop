import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: number;
}

/**
 * Blanco "B" monogram logo - a gold cursive B in a circular border.
 * Matches the bakery's branded monogram from the uploaded images.
 */
export function BlancoMonogram({ className, size = 48 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="blancoGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B8941F" />
          <stop offset="30%" stopColor="#D4AF37" />
          <stop offset="50%" stopColor="#F4D977" />
          <stop offset="70%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B8941F" />
        </linearGradient>
        <linearGradient id="blancoGoldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8C96A" />
          <stop offset="50%" stopColor="#F8E7A0" />
          <stop offset="100%" stopColor="#E8C96A" />
        </linearGradient>
        <filter id="blancoGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Outer circle ring */}
      <circle cx="50" cy="50" r="46" stroke="url(#blancoGold)" strokeWidth="2" fill="none" />
      {/* Inner decorative ring */}
      <circle cx="50" cy="50" r="42" stroke="url(#blancoGold)" strokeWidth="0.5" fill="none" opacity="0.6" />
      {/* Small ornamental dots at cardinal points */}
      <circle cx="50" cy="6" r="1.5" fill="url(#blancoGold)" />
      <circle cx="50" cy="94" r="1.5" fill="url(#blancoGold)" />
      <circle cx="6" cy="50" r="1.5" fill="url(#blancoGold)" />
      <circle cx="94" cy="50" r="1.5" fill="url(#blancoGold)" />
      {/* The cursive B */}
      <g filter="url(#blancoGlow)">
        <path
          d="M 38 28 Q 38 24 40 24 L 44 24 Q 48 24 48 28 L 48 46 Q 52 44 56 44 Q 64 44 64 50 Q 64 55 60 57 Q 66 58 66 64 Q 66 72 58 72 L 44 72 Q 40 72 40 68 L 40 32 Q 38 30 38 28 Z M 48 48 L 48 55 L 56 55 Q 60 55 60 51 Q 60 48 56 48 L 48 48 Z M 48 60 L 48 67 L 58 67 Q 62 67 62 63 Q 62 60 58 60 L 48 60 Z"
          fill="url(#blancoGold)"
          stroke="url(#blancoGoldStroke)"
          strokeWidth="0.8"
        />
        {/* Decorative flourish on B */}
        <path
          d="M 36 28 Q 33 26 35 23 Q 38 21 40 24"
          stroke="url(#blancoGold)"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      {/* Bottom decorative flourish */}
      <path
        d="M 40 78 Q 50 80 60 78"
        stroke="url(#blancoGold)"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Full Blanco wordmark logo with "Blanco" in serif + "BAKE SHOP" subtitle
 */
export function BlancoWordmark({
  className,
  showSubtitle = true,
  variant = "default",
}: {
  className?: string;
  showSubtitle?: boolean;
  variant?: "default" | "glow" | "outline";
}) {
  return (
    <div className={cn("flex flex-col items-center leading-none", className)}>
      <span
        className={cn(
          "font-serif font-bold tracking-[0.02em]",
          variant === "glow" && "text-gold-shimmer text-glow-gold",
          variant === "outline" && "text-transparent [-webkit-text-stroke:1px_#D4AF37]",
          variant === "default" && "text-gold-gradient"
        )}
      >
        Blanco
      </span>
      {showSubtitle && (
        <span
          className={cn(
            "font-display tracking-[0.55em] text-[0.55em] uppercase mt-0.5",
            "text-blanco-gold"
          )}
        >
          Bake Shop
        </span>
      )}
    </div>
  );
}

/**
 * Combined monogram + wordmark - used in navbar
 */
export function BlancoLogo({ className, size = 40 }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <BlancoMonogram size={size} className="drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
      <BlancoWordmark />
    </div>
  );
}
