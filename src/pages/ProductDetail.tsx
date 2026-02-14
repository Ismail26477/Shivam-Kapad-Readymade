import { useParams, Link, useNavigate } from "react-router-dom";
import { getProductById, products } from "@/data/products";
import { useStore } from "@/store/useStore";
import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Heart, Minus, Plus, Share2, ChevronDown, ShoppingBag, ZoomIn, X, ChevronLeft, ChevronRight, Ruler } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import RecentlyViewed from "@/components/RecentlyViewed";
import SizeQuiz from "@/components/SizeQuiz";
import CustomerReviews from "@/components/CustomerReviews";
const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = getProductById(id || "");
  const { addToCart, toggleWishlist, isInWishlist, addToRecentlyViewed } = useStore();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [qty, setQty] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [added, setAdded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [showSizeQuiz, setShowSizeQuiz] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // Track recently viewed
  useEffect(() => {
    if (product) addToRecentlyViewed(product.id);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <p className="text-lg font-semibold mb-2">Product not found</p>
        <Link to="/" className="text-primary text-sm">← Back to shop</Link>
      </div>
    );
  }

  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const wishlisted = isInWishlist(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    for (let i = 0; i < qty; i++) {
      addToCart(product, selectedSize, selectedColor);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const diffX = e.changedTouches[0].clientX - touchStart.current.x;
    const diffY = Math.abs(e.changedTouches[0].clientY - touchStart.current.y);
    if (Math.abs(diffX) > 50 && diffY < 100) {
      if (diffX < 0 && activeImage < images.length - 1) setActiveImage(activeImage + 1);
      if (diffX > 0 && activeImage > 0) setActiveImage(activeImage - 1);
    }
    touchStart.current = null;
  };

  const handleZoomMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!zoomed) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  return (
    <div className="pb-24">
      {/* Top bar */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-md flex items-center justify-between px-4 py-3 border-b">
        <button onClick={() => navigate(-1)} className="p-1"><ArrowLeft size={22} /></button>
        <div className="flex gap-3">
          <button onClick={() => toggleWishlist(product.id)}>
            <Heart size={22} className={wishlisted ? "fill-accent text-accent" : ""} />
          </button>
          <Share2 size={22} className="text-muted-foreground" />
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative">
        <div
          ref={galleryRef}
          className="aspect-[3/4] bg-muted relative overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={images[activeImage]}
            alt={`${product.name} - View ${activeImage + 1}`}
            className="w-full h-full object-cover transition-all duration-300"
          />
          {/* Zoom button */}
          <button
            onClick={() => setZoomed(true)}
            className="absolute bottom-3 right-3 p-2 bg-background/80 backdrop-blur-sm rounded-full shadow"
          >
            <ZoomIn size={18} />
          </button>
          {/* Navigation arrows */}
          {activeImage > 0 && (
            <button
              onClick={() => setActiveImage(activeImage - 1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-background/70 backdrop-blur-sm rounded-full"
            >
              <ChevronLeft size={18} />
            </button>
          )}
          {activeImage < images.length - 1 && (
            <button
              onClick={() => setActiveImage(activeImage + 1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-background/70 backdrop-blur-sm rounded-full"
            >
              <ChevronRight size={18} />
            </button>
          )}
        </div>

        {/* Dot indicators */}
        {images.length > 1 && (
          <div className="flex justify-center gap-1.5 py-2.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`rounded-full transition-all ${
                  i === activeImage ? "w-6 h-2 bg-primary" : "w-2 h-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        )}

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div className="flex gap-2 px-4 pb-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`w-16 h-20 rounded-lg overflow-hidden border-2 transition ${
                  i === activeImage ? "border-primary" : "border-transparent opacity-60"
                }`}
              >
                <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Zoom Modal */}
      {zoomed && (
        <div className="fixed inset-0 z-[100] bg-foreground/95 flex items-center justify-center">
          <button
            onClick={() => setZoomed(false)}
            className="absolute top-4 right-4 p-2 bg-background/20 rounded-full z-10"
          >
            <X size={22} className="text-background" />
          </button>
          <div
            className="w-full h-full overflow-hidden cursor-crosshair"
            onTouchMove={handleZoomMove}
            onMouseMove={handleZoomMove}
            onClick={() => setZoomed(false)}
          >
            <img
              src={images[activeImage]}
              alt={product.name}
              className="w-full h-full object-contain"
              style={{
                transform: "scale(2.5)",
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                transition: "transform-origin 0.1s ease-out",
              }}
            />
          </div>
          {/* Zoom image counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-background/20 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-background text-xs">{activeImage + 1} / {images.length}</span>
          </div>
        </div>
      )}

      {/* Info */}
      <div className="px-4 py-4">
        {product.badge && (
          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
            product.badge === "sale" ? "bg-sale text-sale-foreground"
              : product.badge === "genz" ? "bg-genz text-genz-foreground"
              : product.badge === "new" ? "bg-success text-success-foreground"
              : "bg-gold text-gold-foreground"
          }`}>
            {product.badge === "genz" ? "Gen-Z" : product.badge}
          </span>
        )}
        <h1 className="font-display text-xl font-bold mt-2 leading-tight">{product.name}</h1>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-2xl font-bold">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <>
              <span className="text-base text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>
              <span className="text-sm text-sale font-semibold">-{discount}%</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-gold">★</span>
          <span className="text-sm">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
        </div>

        <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{product.description}</p>

        {/* Colors */}
        {product.colors && product.colors.length > 0 && (
          <div className="mt-4">
            <p className="text-sm font-semibold mb-2">Color</p>
            <div className="flex gap-2 flex-wrap">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  className={`px-3 py-1.5 rounded-full text-xs border transition ${
                    selectedColor === c ? "border-primary bg-primary/10 font-semibold" : "border-border"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sizes */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold">Size</p>
            <button onClick={() => setShowSizeGuide(!showSizeGuide)} className="text-xs text-primary flex items-center gap-1">
              Size Guide <ChevronDown size={12} className={showSizeGuide ? "rotate-180" : ""} />
            </button>
          </div>
          {showSizeGuide && (
            <div className="bg-muted rounded-lg p-3 mb-3 text-xs text-muted-foreground">
              <p className="font-medium text-foreground mb-1">Size Guide</p>
              <p>S: Chest 36" | M: Chest 38" | L: Chest 40" | XL: Chest 42" | XXL: Chest 44"</p>
              <p className="mt-1">Free Size: Adjustable / One size fits most</p>
              <p className="mt-1">Kids: Refer to age-based sizing on tag</p>
            </div>
          )}
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`min-w-[44px] h-10 px-3 rounded-lg text-sm font-medium border transition ${
                  selectedSize === s ? "border-primary bg-primary text-primary-foreground" : "border-border"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowSizeQuiz(true)}
            className="mt-2 w-full flex items-center justify-center gap-2 border border-dashed border-primary/40 rounded-lg py-2 text-xs text-primary font-semibold"
          >
            <Ruler size={14} /> Not sure? Take the Size Quiz
          </button>
        </div>

        <SizeQuiz
          open={showSizeQuiz}
          onClose={() => setShowSizeQuiz(false)}
          sizes={product.sizes}
          onSelectSize={(size) => setSelectedSize(size)}
        />

        {/* Quantity */}
        <div className="mt-4 flex items-center gap-4">
          <p className="text-sm font-semibold">Qty</p>
          <div className="flex items-center border rounded-lg">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2"><Minus size={16} /></button>
            <span className="px-3 text-sm font-semibold">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="p-2"><Plus size={16} /></button>
          </div>
        </div>

        {/* Delivery info */}
        <div className="mt-4 bg-muted rounded-lg p-3 space-y-1.5">
          <p className="text-xs font-semibold">📦 Free Delivery on orders above ₹999</p>
          <p className="text-xs text-muted-foreground">🔄 Easy 7-day returns & exchanges</p>
          <p className="text-xs text-muted-foreground">✅ Cash on Delivery available</p>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-[60px] left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-background/95 backdrop-blur-md border-t px-4 py-3 z-40">
        <button
          onClick={handleAddToCart}
          disabled={!selectedSize}
          className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition ${
            !selectedSize
              ? "bg-muted text-muted-foreground"
              : added
              ? "bg-success text-success-foreground"
              : "bg-primary text-primary-foreground"
          }`}
        >
          <ShoppingBag size={18} />
          {!selectedSize ? "Select a size" : added ? "Added to Cart ✓" : `Add to Cart — ₹${(product.price * qty).toLocaleString()}`}
        </button>
      </div>

      {/* Customer Reviews */}
      <CustomerReviews
        productId={product.id}
        averageRating={product.rating}
        totalReviews={product.reviews}
      />

      {/* Recently Viewed */}
      <RecentlyViewed />

      {/* Related */}
      {related.length > 0 && (
        <section className="px-4 mt-4 mb-6">
          <h3 className="font-display text-base font-bold mb-3">You May Also Like</h3>
          <div className="grid grid-cols-2 gap-3">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
