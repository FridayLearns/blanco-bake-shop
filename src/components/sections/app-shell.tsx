"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "@/lib/router/store";
import { FloatingNavbar } from "@/components/sections/floating-navbar";
import { CartDrawer } from "@/components/sections/cart-drawer";
import { FloatingChat } from "@/components/sections/floating-chat";
import { SiteFooter } from "@/components/sections/site-footer";
import { WishlistDrawer } from "@/components/sections/wishlist-drawer";
import { SearchPalette } from "@/components/sections/search-palette";

// Views are code-split per route for fast initial paint.
const ViewLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center bg-blanco-cream">
    <div className="flex flex-col items-center gap-4">
      <div className="relative size-12">
        <div className="absolute inset-0 rounded-full border-2 border-blanco-gold/20" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-blanco-gold animate-spin" />
      </div>
      <span className="font-display text-xs uppercase tracking-[0.3em] text-blanco-cocoa/50">
        Warming the oven…
      </span>
    </div>
  </div>
);

const HomeView = dynamic(() => import("@/components/views/home-view").then((m) => m.HomeView), { ssr: true, loading: ViewLoader });
const ShopView = dynamic(() => import("@/components/views/shop-view").then((m) => m.ShopView), { ssr: false, loading: ViewLoader });
const ProductView = dynamic(() => import("@/components/views/product-view").then((m) => m.ProductView), { ssr: false, loading: ViewLoader });
const StoryView = dynamic(() => import("@/components/views/story-view").then((m) => m.StoryView), { ssr: false, loading: ViewLoader });
const CustomCakeView = dynamic(() => import("@/components/views/custom-cake-view").then((m) => m.CustomCakeView), { ssr: false, loading: ViewLoader });
const JournalView = dynamic(() => import("@/components/views/journal-view").then((m) => m.JournalView), { ssr: false, loading: ViewLoader });
const ClassesView = dynamic(() => import("@/components/views/classes-view").then((m) => m.ClassesView), { ssr: false, loading: ViewLoader });
const ContactView = dynamic(() => import("@/components/views/contact-view").then((m) => m.ContactView), { ssr: false, loading: ViewLoader });

const viewVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

function ActiveView({ view, params }: { view: string; params: Record<string, string> }) {
  switch (view) {
    case "shop":
      return <ShopView />;
    case "product":
      return <ProductView productId={params.id} />;
    case "story":
      return <StoryView />;
    case "custom":
      return <CustomCakeView />;
    case "journal":
      return <JournalView initialSlug={params.slug} />;
    case "classes":
      return <ClassesView />;
    case "contact":
      return <ContactView />;
    case "home":
    default:
      return <HomeView />;
  }
}

export function AppShell() {
  const view = useRouter((s) => s.view);
  const params = useRouter((s) => s.params);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <FloatingNavbar />
      <CartDrawer />
      <WishlistDrawer />
      <SearchPalette />
      <FloatingChat />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={view + (params.id ?? params.slug ?? params.cat ?? "")}
            variants={viewVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ActiveView view={view} params={params} />
          </motion.div>
        </AnimatePresence>
      </main>

      <SiteFooter />
    </div>
  );
}

export default AppShell;
