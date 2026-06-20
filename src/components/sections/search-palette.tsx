"use client";

import { useState, useMemo } from "react";
import {
  CommandDialog, CommandInput, CommandList, CommandEmpty,
  CommandGroup, CommandItem, CommandSeparator,
} from "@/components/ui/command";
import { useUI } from "@/lib/ui-store";
import { useRouter, type ViewId } from "@/lib/router/store";
import { products, categories } from "@/lib/data/products";
import { journalArticles } from "@/lib/data/journal";
import { bakingClasses } from "@/lib/data/classes";
import { Search, ShoppingBag, BookOpen, GraduationCap, Layers, ArrowRight } from "lucide-react";

const formatPKR = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

const PAGES: { label: string; view: ViewId; desc: string; icon: React.ElementType }[] = [
  { label: "Home", view: "home", desc: "The Blanco front page", icon: Search },
  { label: "Shop the Bakery", view: "shop", desc: "Full product catalogue", icon: ShoppingBag },
  { label: "Our Story", view: "story", desc: "Heritage, craft & the baker", icon: BookOpen },
  { label: "Custom Celebration Cakes", view: "custom", desc: "Build your dream cake", icon: Layers },
  { label: "Journal", view: "journal", desc: "Recipes & behind-the-bench", icon: BookOpen },
  { label: "Baking Classes", view: "classes", desc: "Workshops & bookings", icon: GraduationCap },
  { label: "Contact & Visit", view: "contact", desc: "Hours, map & details", icon: Search },
];

export function SearchPalette() {
  const open = useUI((s) => s.searchOpen);
  const setOpen = useUI((s) => s.setSearchOpen);
  const navigate = useRouter((s) => s.navigate);
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return { products: [], articles: [], classes: [] };
    return {
      products: products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.subCategory.toLowerCase().includes(query) ||
            p.tags.some((t) => t.toLowerCase().includes(query))
        )
        .slice(0, 6),
      articles: journalArticles
        .filter(
          (a) =>
            a.title.toLowerCase().includes(query) ||
            a.excerpt.toLowerCase().includes(query) ||
            a.tags.some((t) => t.toLowerCase().includes(query))
        )
        .slice(0, 4),
      classes: bakingClasses
        .filter(
          (c) => c.title.toLowerCase().includes(query) || c.blurb.toLowerCase().includes(query)
        )
        .slice(0, 3),
    };
  }, [q]);

  const go = (view: ViewId, params?: Record<string, string>) => {
    setOpen(false);
    setQ("");
    navigate(view, params);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setQ("");
      }}
      title="Search Blanco Bake Shop"
      description="Find products, articles, classes and pages"
      className="max-w-2xl rounded-2xl border-blanco-gold/30 bg-blanco-cream"
    >
      <CommandInput
        placeholder="Search breads, cakes, classes, journal…"
        value={q}
        onValueChange={setQ}
      />
      <CommandList className="max-h-[60vh]">
        <CommandEmpty className="text-blanco-cocoa/50 py-8">
          No matches for “{q}”. Try “sourdough”, “cake”, or “class”.
        </CommandEmpty>

        {!q && (
          <CommandGroup heading="Pages">
            {PAGES.map((p) => (
              <CommandItem
                key={p.view}
                value={`${p.label} ${p.desc}`}
                onSelect={() => go(p.view)}
                className="data-[selected=true]:bg-blanco-gold/15 data-[selected=true]:text-blanco-cocoa"
              >
                <p.icon className="size-4 text-blanco-gold" />
                <div className="flex flex-col">
                  <span className="font-medium text-blanco-cocoa">{p.label}</span>
                  <span className="text-xs text-blanco-cocoa/55">{p.desc}</span>
                </div>
                <ArrowRight className="ml-auto size-3.5 text-blanco-cocoa/40" />
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {results.products.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Products">
              {results.products.map((p) => (
                <CommandItem
                  key={p.id}
                  value={`${p.name} ${p.category} ${p.tags.join(" ")}`}
                  onSelect={() => go("product", { id: p.slug })}
                  className="data-[selected=true]:bg-blanco-gold/15"
                >
                  <img
                    src={p.image}
                    alt=""
                    className="size-8 rounded-md object-cover border border-blanco-gold/30"
                  />
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="font-medium text-blanco-cocoa truncate">{p.name}</span>
                    <span className="text-xs text-blanco-cocoa/55 capitalize">
                      {p.category} · {formatPKR(p.price)}
                    </span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        {results.articles.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Journal">
              {results.articles.map((a) => (
                <CommandItem
                  key={a.id}
                  value={`${a.title} ${a.excerpt}`}
                  onSelect={() => go("journal", { slug: a.slug })}
                  className="data-[selected=true]:bg-blanco-gold/15"
                >
                  <BookOpen className="size-4 text-blanco-gold" />
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="font-medium text-blanco-cocoa truncate">{a.title}</span>
                    <span className="text-xs text-blanco-cocoa/55">{a.category} · {a.readMins} min</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        {results.classes.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Classes">
              {results.classes.map((c) => (
                <CommandItem
                  key={c.id}
                  value={`${c.title} ${c.blurb}`}
                  onSelect={() => go("classes")}
                  className="data-[selected=true]:bg-blanco-gold/15"
                >
                  <GraduationCap className="size-4 text-blanco-gold" />
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="font-medium text-blanco-cocoa truncate">{c.title}</span>
                    <span className="text-xs text-blanco-cocoa/55">{c.level} · {formatPKR(c.price)}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        {q && results.products.length === 0 && results.articles.length === 0 && results.classes.length === 0 && (
          <CommandGroup heading="Quick links">
            <CommandItem value="browse shop" onSelect={() => go("shop")}>
              <ShoppingBag className="size-4 text-blanco-gold" />
              Browse the full shop
            </CommandItem>
            <CommandItem value="custom cake" onSelect={() => go("custom")}>
              <Layers className="size-4 text-blanco-gold" />
              Order a custom cake
            </CommandItem>
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}

export default SearchPalette;
