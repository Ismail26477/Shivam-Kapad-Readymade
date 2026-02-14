import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { products } from "@/data/products";
import { useStore } from "@/store/useStore";

interface Look {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  productIds: string[];
}

const looks: Look[] = [
  { id: "l1", title: "Festive Elegance", subtitle: "Wedding season ready", tags: ["Bridal", "Heavy Work", "Gold"], productIds: ["p3", "p14", "p33"] },
  { id: "l2", title: "Contemporary Ethnic", subtitle: "Modern meets traditional", tags: ["Chic", "Pastel", "Embroidered"], productIds: ["p1", "p2", "p20", "p21"] },
  { id: "l3", title: "Power Dressing", subtitle: "Men's formal collection", tags: ["Formal", "Black", "Statement"], productIds: ["p5", "p24", "p27"] },
  { id: "l4", title: "Saree Collection", subtitle: "Timeless drapes", tags: ["Silk", "Banarasi", "Traditional"], productIds: ["p19", "p36", "p23"] },
  { id: "l5", title: "Kids Fashion Week", subtitle: "Little fashionistas", tags: ["Trendy", "Playful", "Mix & Match"], productIds: ["p8", "p30", "p31"] },
  { id: "l6", title: "Groom's Edit", subtitle: "The perfect groom look", tags: ["Sherwani", "Jodhpuri", "Royal"], productIds: ["p24", "p35", "p5"] },
  { id: "l7", title: "Street Ready", subtitle: "Gen-Z approved styles", tags: ["Streetwear", "Oversized", "Cool"], productIds: ["p10", "p16", "p44"] },
];

const Lookbook = () => {
  const { addToCart } = useStore();

  return (
    <div className="pb-20">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-md flex items-center gap-3 px-4 py-3 border-b">
        <Link to="/"><ArrowLeft size={22} /></Link>
        <h1 className="font-display text-lg font-bold">Style Lookbook</h1>
      </div>

      <div className="px-4 py-4 space-y-8">
        {looks.map((look) => {
          const lookProducts = look.productIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);
          const heroProduct = lookProducts[0];

          return (
            <div key={look.id} className="animate-fade-up">
              {/* Hero image */}
              {heroProduct && (
                <div className="aspect-[3/4] rounded-xl overflow-hidden mb-3 relative">
                  <img src={heroProduct.image} alt={look.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs uppercase tracking-widest text-background/70">{look.subtitle}</p>
                    <h3 className="font-display text-2xl font-bold text-background">{look.title}</h3>
                    <div className="flex gap-1.5 mt-2">
                      {look.tags.map((tag) => (
                        <span key={tag} className="bg-background/20 text-background text-[10px] px-2 py-0.5 rounded-full backdrop-blur-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Shop the look */}
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-2">Shop the Look</p>
              <div className="flex gap-3 overflow-x-auto hide-scrollbar">
                {lookProducts.map((p) => p && (
                  <Link key={p.id} to={`/product/${p.id}`} className="flex-shrink-0 w-28">
                    <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-1.5">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <p className="text-[11px] font-medium line-clamp-2">{p.name}</p>
                    <p className="text-xs font-bold">₹{p.price.toLocaleString()}</p>
                  </Link>
                ))}
              </div>

              <button
                onClick={() => {
                  lookProducts.forEach((p) => {
                    if (p) addToCart(p, p.sizes[1] || p.sizes[0]);
                  });
                }}
                className="w-full mt-3 py-2.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-semibold flex items-center justify-center gap-2"
              >
                <ShoppingBag size={16} />
                Add Entire Look to Cart
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Lookbook;
