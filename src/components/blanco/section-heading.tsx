"use client";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/blanco/motion";
import { Sparkles } from "lucide-react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  ornament?: boolean;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  ornament = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]",
          light
            ? "border-blanco-gold/40 bg-blanco-gold/15 text-blanco-gold-light"
            : "border-blanco-gold/30 bg-blanco-gold/10 text-blanco-gold-dark"
        )}>
          <Sparkles className="size-3" />
          {eyebrow}
        </span>
      )}
      <h2 className={cn(
        "font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05]",
        light ? "text-blanco-cream" : "text-blanco-cocoa"
      )}>
        {title}
      </h2>
      {ornament && align === "center" && (
        <div className="mt-1 flex items-center gap-2">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-blanco-gold" />
          <span className="size-1.5 rotate-45 bg-blanco-gold" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-blanco-gold" />
        </div>
      )}
      {subtitle && (
        <p
          className={cn(
            "max-w-2xl text-sm sm:text-base leading-relaxed",
            light ? "text-blanco-cream/65" : "text-blanco-cocoa/65",
            align === "center" ? "mx-auto" : ""
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
