"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useRouter } from "@/lib/router/store";
import { useCart } from "@/lib/cart-store";
import { useWishlist, useRecentlyViewed } from "@/lib/wishlist-store";
import { Reveal, Stagger, staggerItem } from "@/components/blanco/motion";
import { products, type ProductReview } from "@/lib/data/products";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Star, Heart, ShoppingBag, Minus, Plus, ChevronLeft, ChevronRight, Home,
  Truck, ShieldCheck, Leaf, Clock, Check, ArrowRight, Sparkles, Quote,
} from "lucide-react";
import { cn } from "@/lib/utils";

const formatPKR = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

function Stars({ rating, className, size = "size-3.5" }: { rating: number; className?: string; size?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(size, i <= Math.round(rating) ? "fill-blanco-gold text-blanco-gold" : "fill-none text-blanco-gold/30")}
        />
      ))}
    </div>
  );
}

export function ProductView({ productId }: { productId?: string }) {
  const navigate = useRouter((s) => s.navigate);
  const addItem = useCart((s) => s.addItem);
  const wishToggle = useWishlist((s) => s.toggle);
  const wishHas = useWishlist((s) => s.has);
  const pushRecent = useRecentlyViewed((s) => s.push);
  const recentIds = useRecentlyViewed((s) => s.ids);

  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [reviewForm, setReviewForm] = useState({ name: "", rating: 5, title: "", comment: "" });
  const [submitting, setSubmitting] = useState(false);

  const product = useMemo(
    () => products.find((p) => p.slug === productId || p.id === productId),
    [productId]
  );

  useEffect(() => {
    if (product) {
      setReviews(product.reviews ?? []);
      setActiveImg(0);
      setQty(1);
      pushRecent(product.id);
    }
  }, [product?.id, pushRecent]);

  if (!product) {
    return (
      <div className="pt-32 pb-20 flex flex-col items-center justify-center text-center px-5">
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-blanco-gold/15 blur-2xl rounded-full" />
          <div className="relative w-24 h-24 rounded-full bg-white border-2 border-blanco-gold/30 flex items-center justify-center">
            <ShoppingBag className="size-10 text-blanco-cocoa/40" />
          </div>
        </div>
        <h2 className="font-serif text-3xl text-blanco-cocoa mb-2">Product not found</h2>
        <p className="text-sm text-blanco-cocoa/60 mb-6 max-w-sm">
          The item you&apos;re looking for may have sold out or moved. Browse the full counter instead.
        </p>
        <Button onClick={() => navigate("shop")} className="h-11 px-6 rounded-xl bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white">
          <ChevronLeft className="size-4 mr-1" /> Back to shop
        </Button>
      </div>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const inWish = wishHas(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const recent = recentIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p) => p && p.id !== product.id)
    .slice(0, 4) as typeof products;

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewForm.name.trim().length < 2) return toast.error("Please add your name.");
    if (reviewForm.title.trim().length < 3) return toast.error("Please add a title.");
    if (reviewForm.comment.trim().length < 10) return toast.error("Your review is too short.");
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, ...reviewForm }),
      });
      const data = await res.json();
      if (data.ok) {
        setReviews((r) => [data.review, ...r]);
        setReviewForm({ name: "", rating: 5, title: "", comment: "" });
        toast.success("Review posted — thank you!");
      } else {
        toast.error(data.error || "Could not post review.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-blanco-cocoa/55 mb-6">
          <button onClick={() => navigate("home")} className="flex items-center gap-1 hover:text-blanco-gold transition-colors">
            <Home className="size-3.5" /> Home
          </button>
          <ChevronRight className="size-3.5" />
          <button onClick={() => navigate("shop")} className="hover:text-blanco-gold transition-colors">Shop</button>
          <ChevronRight className="size-3.5" />
          <span className="text-blanco-cocoa font-medium truncate max-w-[160px]">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery */}
          <Reveal>
            <div className="lg:sticky lg:top-24 flex flex-col gap-3">
              <div className="relative rounded-3xl overflow-hidden arch-top-lg border-2 border-blanco-gold/30 shadow-[0_20px_50px_-20px_rgba(74,55,40,0.3)]">
                <img src={gallery[activeImg]} alt={product.name} className="aspect-square w-full object-cover" />
                {product.bestSeller && (
                  <span className="absolute top-4 left-4 rounded-full bg-blanco-cocoa/90 text-blanco-gold text-[10px] font-bold uppercase tracking-wider px-3 py-1 backdrop-blur">
                    Best Seller
                  </span>
                )}
                <div className="absolute bottom-4 right-4 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 flex items-center gap-1.5">
                  <Stars rating={product.rating} />
                  <span className="text-xs font-semibold text-blanco-cocoa">{product.rating}</span>
                </div>
              </div>
              {gallery.length > 1 && (
                <div className="flex gap-2">
                  {gallery.map((g, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={cn(
                        "size-16 rounded-xl overflow-hidden border-2 transition-all",
                        activeImg === i ? "border-blanco-gold scale-105" : "border-blanco-gold/20 opacity-70 hover:opacity-100"
                      )}
                      aria-label={`View image ${i + 1}`}
                    >
                      <img src={g} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Reveal>

          {/* Details */}
          <Reveal delay={0.1}>
            <div className="flex flex-col">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blanco-gold-dark capitalize">
                {product.category} · {product.subCategory}
              </span>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-blanco-cocoa leading-[1.05]">
                {product.name}
              </h1>

              <div className="mt-3 flex items-center gap-3">
                <Stars rating={product.rating} size="size-4" />
                <span className="text-sm text-blanco-cocoa/60">{product.rating} · {product.reviewCount} reviews</span>
              </div>

              <div className="mt-5 flex items-end gap-3">
                <span className="font-serif text-4xl font-bold text-gold-gradient">{formatPKR(product.price)}</span>
                {product.oldPrice && (
                  <span className="text-lg text-blanco-cocoa/40 line-through mb-1">{formatPKR(product.oldPrice)}</span>
                )}
              </div>

              <p className="mt-5 text-sm sm:text-base text-blanco-cocoa/70 leading-relaxed">
                {product.description}
              </p>

              {/* Ingredients pills */}
              {product.ingredients?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {product.ingredients.slice(0, 6).map((ing) => (
                    <span key={ing} className="rounded-full bg-blanco-mint/15 border border-blanco-mint/30 px-2.5 py-1 text-[11px] text-blanco-cocoa/75">
                      {ing}
                    </span>
                  ))}
                </div>
              )}

              {/* Quantity + actions */}
              <div className="mt-7 flex items-center gap-3">
                <div className="flex items-center gap-1 rounded-full border border-blanco-gold/30 bg-white p-1">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="size-9 rounded-full flex items-center justify-center text-blanco-cocoa/70 hover:bg-blanco-gold/15 hover:text-blanco-gold transition-colors disabled:opacity-40"
                    disabled={qty <= 1}
                    aria-label="Decrease quantity"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="min-w-[32px] text-center font-semibold text-blanco-cocoa tabular-nums">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="size-9 rounded-full flex items-center justify-center text-blanco-cocoa/70 hover:bg-blanco-gold/15 hover:text-blanco-gold transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>

                <Button
                  onClick={() => { addItem({ id: product.id, name: product.name, price: product.price, image: product.image }, qty); toast.success(`${qty} × ${product.name} added to cart`); }}
                  className="flex-1 h-12 rounded-xl bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white shadow-[0_6px_20px_-4px_rgba(212,175,55,0.6)] hover:-translate-y-0.5 transition-all"
                >
                  <ShoppingBag className="size-4" /> Add to cart · {formatPKR(product.price * qty)}
                </Button>

                <Button
                  onClick={() => { wishToggle({ id: product.id, name: product.name, price: product.price, image: product.image, slug: product.slug }); toast.success(inWish ? "Removed from wishlist" : "Saved to wishlist"); }}
                  variant="outline"
                  className={cn("h-12 w-12 p-0 rounded-xl border-blanco-gold/40", inWish && "border-blanco-rose bg-blanco-rose/10")}
                  aria-label={inWish ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart className={cn("size-5", inWish ? "fill-blanco-rose text-blanco-rose" : "text-blanco-cocoa/60")} />
                </Button>
              </div>

              {/* Trust row */}
              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  { icon: Truck, label: "Same-day delivery", sub: "Wah Cantt & Islamabad" },
                  { icon: ShieldCheck, label: "Secure checkout", sub: "Encrypted & protected" },
                  { icon: Leaf, label: "Clean labels", sub: "No preservatives" },
                  { icon: Clock, label: "Baked at dawn", sub: "Fresh every morning" },
                ].map((t) => (
                  <div key={t.label} className="flex items-center gap-2.5 rounded-xl bg-white/60 border border-blanco-gold/15 p-2.5">
                    <t.icon className="size-4 text-blanco-gold shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-blanco-cocoa truncate">{t.label}</p>
                      <p className="text-[10px] text-blanco-cocoa/55 truncate">{t.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Tabs */}
        <Reveal className="mt-14">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="bg-white/60 border border-blanco-gold/20 rounded-xl p-1 h-auto">
              <TabsTrigger value="description" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blanco-gold-dark data-[state=active]:via-blanco-gold data-[state=active]:to-blanco-gold-light data-[state=active]:text-white text-blanco-cocoa/70">
                Description
              </TabsTrigger>
              <TabsTrigger value="ingredients" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blanco-gold-dark data-[state=active]:via-blanco-gold data-[state=active]:to-blanco-gold-light data-[state=active]:text-white text-blanco-cocoa/70">
                Ingredients
              </TabsTrigger>
              <TabsTrigger value="reviews" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blanco-gold-dark data-[state=active]:via-blanco-gold data-[state=active]:to-blanco-gold-light data-[state=active]:text-white text-blanco-cocoa/70">
                Reviews ({reviews.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <div className="prose max-w-none rounded-2xl bg-white/60 border border-blanco-gold/15 p-6 sm:p-8">
                <p className="text-sm sm:text-base text-blanco-cocoa/75 leading-relaxed whitespace-pre-line">
                  {product.longDescription || product.description}
                </p>
                {product.tags?.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {product.tags.map((t) => (
                      <span key={t} className="rounded-full bg-blanco-cream-deep px-2.5 py-1 text-[11px] text-blanco-cocoa/65">#{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="ingredients" className="mt-6">
              <div className="rounded-2xl bg-white/60 border border-blanco-gold/15 p-6 sm:p-8">
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {product.ingredients.map((ing) => (
                    <li key={ing} className="flex items-center gap-2 text-sm text-blanco-cocoa/75">
                      <Check className="size-4 text-blanco-mint-deep shrink-0" />
                      {ing}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-blanco-cocoa/55 border-t border-blanco-gold/15 pt-4">
                  Allergens: contains wheat, dairy, eggs. Made in a kitchen that handles nuts. Please inform us of any allergies when ordering.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <div className="grid lg:grid-cols-[1fr_360px] gap-6">
                {/* Review list */}
                <div className="space-y-4 max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
                  {reviews.length === 0 ? (
                    <div className="rounded-2xl bg-white/60 border border-blanco-gold/15 p-8 text-center">
                      <Quote className="size-8 text-blanco-gold/40 mx-auto mb-3" />
                      <p className="text-sm text-blanco-cocoa/60">No reviews yet — be the first to share your experience!</p>
                    </div>
                  ) : (
                    reviews.map((r) => (
                      <div key={r.id} className="rounded-2xl bg-white/70 border border-blanco-gold/15 p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <div className="size-9 rounded-full bg-gradient-to-br from-blanco-gold to-blanco-gold-dark flex items-center justify-center text-white text-sm font-bold">
                                {r.authorName.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-blanco-cocoa flex items-center gap-1.5">
                                  {r.authorName}
                                  {r.verified && <Check className="size-3 text-blanco-mint-deep" />}
                                </p>
                                <Stars rating={r.rating} />
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] text-blanco-cocoa/45">{new Date(r.date).toLocaleDateString("en-PK", { month: "short", day: "numeric", year: "numeric" })}</span>
                        </div>
                        <h4 className="mt-3 font-serif text-base text-blanco-cocoa">{r.title}</h4>
                        <p className="mt-1 text-sm text-blanco-cocoa/70 leading-relaxed">{r.comment}</p>
                      </div>
                    ))
                  )}
                </div>

                {/* Review form */}
                <form onSubmit={submitReview} className="lg:sticky lg:top-24 h-fit rounded-2xl blanco-card p-5 flex flex-col gap-3">
                  <h3 className="font-serif text-lg text-blanco-cocoa">Write a review</h3>
                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-wider text-blanco-cocoa/60">Your rating</label>
                    <div className="mt-1 flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setReviewForm((f) => ({ ...f, rating: i }))}
                          aria-label={`${i} stars`}
                        >
                          <Star className={cn("size-6 transition-colors", i <= reviewForm.rating ? "fill-blanco-gold text-blanco-gold" : "fill-none text-blanco-gold/30 hover:text-blanco-gold/60")} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <Input
                    placeholder="Your name"
                    value={reviewForm.name}
                    onChange={(e) => setReviewForm((f) => ({ ...f, name: e.target.value }))}
                    className="bg-white/70 border-blanco-gold/20 focus-visible:border-blanco-gold"
                  />
                  <Input
                    placeholder="Review title"
                    value={reviewForm.title}
                    onChange={(e) => setReviewForm((f) => ({ ...f, title: e.target.value }))}
                    className="bg-white/70 border-blanco-gold/20 focus-visible:border-blanco-gold"
                  />
                  <Textarea
                    placeholder="Tell us about your experience…"
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                    className="bg-white/70 border-blanco-gold/20 focus-visible:border-blanco-gold min-h-[90px] resize-none"
                  />
                  <Button type="submit" disabled={submitting} className="h-11 rounded-xl bg-gradient-to-r from-blanco-gold-dark via-blanco-gold to-blanco-gold-light text-white">
                    {submitting ? "Posting…" : "Post review"}
                  </Button>
                </form>
              </div>
            </TabsContent>
          </Tabs>
        </Reveal>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <div className="flex items-end justify-between mb-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-blanco-cocoa">You may also <span className="text-gold-gradient">like</span></h2>
              <button onClick={() => navigate("shop")} className="text-sm text-blanco-gold-dark hover:underline flex items-center gap-1">
                View all <ArrowRight className="size-3.5" />
              </button>
            </div>
            <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((p) => (
                <motion.button
                  key={p.id}
                  variants={staggerItem}
                  onClick={() => navigate("product", { id: p.slug })}
                  className="blanco-card overflow-hidden text-left group"
                >
                  <div className="arch-top overflow-hidden">
                    <img src={p.image} alt={p.name} className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                  </div>
                  <div className="p-3">
                    <h4 className="font-serif text-sm text-blanco-cocoa line-clamp-1">{p.name}</h4>
                    <p className="mt-1 text-sm font-semibold text-blanco-gold-dark">{formatPKR(p.price)}</p>
                  </div>
                </motion.button>
              ))}
            </Stagger>
          </section>
        )}

        {/* Recently viewed */}
        {recent.length > 0 && (
          <section className="mt-12">
            <h2 className="font-serif text-xl text-blanco-cocoa mb-4">Recently viewed</h2>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
              {recent.map((p) => (
                <button
                  key={p.id}
                  onClick={() => navigate("product", { id: p.slug })}
                  className="shrink-0 w-28 group"
                >
                  <div className="rounded-xl overflow-hidden border border-blanco-gold/20">
                    <img src={p.image} alt={p.name} className="aspect-square w-full object-cover" loading="lazy" />
                  </div>
                  <p className="mt-1.5 text-xs text-blanco-cocoa/70 line-clamp-1">{p.name}</p>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default ProductView;
