import { Link } from "react-router-dom";
import { categories, getFeaturedProducts, getSaleProducts, getGenZProducts, getNewArrivals, products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import RecentlyViewed from "@/components/RecentlyViewed";
import { ArrowRight, Truck, Shield, RotateCcw, MessageCircle, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

const Index = () => {
  // Flash sale countdown
  const [timeLeft, setTimeLeft] = useState({ h: 5, m: 42, s: 18 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const featured = getFeaturedProducts();
  const saleProducts = getSaleProducts();
  const genZProducts = getGenZProducts();
  const newArrivals = getNewArrivals();

  // Hero slides
  const heroSlides = [
    { title: "New Collection 2025", subtitle: "Ethnic & Contemporary", cta: "Shop Now", bg: "bg-primary" },
    { title: "Wedding Season", subtitle: "Bridal & Festive Wear", cta: "Explore", bg: "bg-accent" },
  ];
  const [heroIndex, setHeroIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setHeroIndex((i) => (i + 1) % heroSlides.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className={`${heroSlides[heroIndex].bg} text-primary-foreground px-5 py-10 transition-colors duration-700`}>
        <p className="text-xs uppercase tracking-[0.3em] opacity-80 mb-2">{heroSlides[heroIndex].subtitle}</p>
        <h2 className="font-display text-3xl font-bold mb-4 leading-tight">{heroSlides[heroIndex].title}</h2>
        <Link
          to="/search"
          className="inline-flex items-center gap-2 bg-background text-foreground px-5 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition"
        >
          {heroSlides[heroIndex].cta} <ArrowRight size={16} />
        </Link>
        <div className="flex gap-1.5 mt-6">
          {heroSlides.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all ${i === heroIndex ? "w-6 bg-background" : "w-2 bg-background/40"}`} />
          ))}
        </div>
      </section>

      {/* Hero Product Scroll */}
      <section className="px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-lg font-bold">Top Picks for You</h3>
          <Link to="/search" className="text-xs text-primary font-semibold">View All</Link>
        </div>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1">
          {products.filter(p => p.badge === "bestseller" || p.badge === "trending").slice(0, 6).map((p) => (
            <div key={p.id} className="flex-shrink-0 w-32">
              <ProductCard product={p} size="small" />
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 py-5">
        <h3 className="font-display text-lg font-bold mb-3">Shop by Category</h3>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              className="flex-shrink-0 flex flex-col items-center gap-1.5"
            >
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-2xl shadow-sm">
                {cat.icon}
              </div>
              <span className="text-xs font-medium">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="mx-4 bg-sale/10 rounded-xl p-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">⚡</span>
            <h3 className="font-display text-base font-bold text-sale">Flash Sale</h3>
          </div>
          <div className="flex gap-1">
            {[
              { label: "h", val: timeLeft.h },
              { label: "m", val: timeLeft.m },
              { label: "s", val: timeLeft.s },
            ].map((t) => (
              <div key={t.label} className="bg-sale text-sale-foreground text-xs font-bold px-2 py-1 rounded">
                {String(t.val).padStart(2, "0")}{t.label}
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar">
          {saleProducts.map((p) => (
            <div key={p.id} className="flex-shrink-0 w-36">
              <ProductCard product={p} size="small" />
            </div>
          ))}
        </div>
      </section>

      {/* Offer Banner */}
      <section className="mx-4 mb-5">
        <div className="bg-primary text-primary-foreground rounded-xl p-5 text-center">
          <p className="text-xs uppercase tracking-widest opacity-80">Special Offer</p>
          <p className="font-display text-xl font-bold mt-1">Flat 10% Off</p>
          <p className="text-sm mt-1 opacity-90">Use code <span className="font-bold">SHIVAM10</span></p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-lg font-bold">Bestsellers & Trending</h3>
          <Link to="/search" className="text-xs text-primary font-semibold">View All</Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="px-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-lg font-bold">New Arrivals</h3>
          <Link to="/search" className="text-xs text-primary font-semibold">View All</Link>
        </div>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar">
          {newArrivals.map((p) => (
            <div key={p.id} className="flex-shrink-0 w-40">
              <ProductCard product={p} size="small" />
            </div>
          ))}
        </div>
      </section>

      {/* Gen-Z Zone */}
      <section className="bg-foreground text-background px-4 py-6 mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={18} className="text-genz" />
          <h3 className="font-display text-lg font-bold">Gen-Z Zone</h3>
        </div>
        <p className="text-xs text-background/60 mb-4">Street style, oversized fits & cool drops</p>
        <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-4">
          {["Streetwear", "Y2K Vibes", "Oversized", "Aesthetic", "Anime Core"].map((s) => (
            <span key={s} className="flex-shrink-0 bg-background/10 text-background text-xs px-3 py-1.5 rounded-full border border-background/20">
              {s}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {genZProducts.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Lookbook Banner */}
      <section className="mx-4 mb-6">
        <Link to="/lookbook" className="block bg-secondary rounded-xl p-5 text-center">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Curated</p>
          <p className="font-display text-xl font-bold mt-1">Style Lookbook</p>
          <p className="text-sm mt-1 text-muted-foreground">Shop complete outfits →</p>
        </Link>
      </section>

      {/* All Products */}
      <section className="px-4 mb-6">
        <h3 className="font-display text-lg font-bold mb-3">All Products</h3>
        <div className="grid grid-cols-2 gap-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="px-4 mb-6">
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Truck, label: "Free Delivery", sub: "Orders above ₹999" },
            { icon: Shield, label: "Secure Payment", sub: "100% Safe" },
            { icon: RotateCcw, label: "Easy Returns", sub: "7-day policy" },
            { icon: MessageCircle, label: "WhatsApp", sub: "24/7 Support" },
          ].map((b) => (
            <div key={b.label} className="bg-card rounded-lg p-3 text-center border">
              <b.icon size={20} className="mx-auto mb-1 text-primary" />
              <p className="text-xs font-semibold">{b.label}</p>
              <p className="text-[10px] text-muted-foreground">{b.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      <RecentlyViewed />

      {/* Newsletter */}
      <section className="mx-4 bg-secondary rounded-xl p-5 mb-6 text-center">
        <h3 className="font-display text-base font-bold mb-1">Stay Updated</h3>
        <p className="text-xs text-muted-foreground mb-3">Get the latest drops & offers</p>
        <div className="flex gap-2">
          <input
            type="email"
            placeholder="Your email"
            className="flex-1 bg-background border rounded-lg px-3 py-2 text-sm"
          />
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold">
            Join
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-6 text-center border-t">
        <h4 className="font-display text-sm font-bold mb-1">Shivam Kapad & Readymade</h4>
        <p className="text-xs text-muted-foreground mb-3">Premium Ethnic & Western Wear</p>
        <div className="flex justify-center gap-4 text-xs text-muted-foreground">
          <Link to="/search">Shop</Link>
          <Link to="/account">Account</Link>
          <Link to="/lookbook">Lookbook</Link>
        </div>
        <p className="text-[10px] text-muted-foreground mt-4">© 2025 Shivam Kapad. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
