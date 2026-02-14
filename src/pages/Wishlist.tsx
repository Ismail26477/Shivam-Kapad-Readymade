import { useStore } from "@/store/useStore";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Link } from "react-router-dom";
import { ArrowLeft, Heart } from "lucide-react";

const Wishlist = () => {
  const { wishlist } = useStore();
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
        <Heart size={48} className="text-muted-foreground mb-4" />
        <h2 className="font-display text-xl font-bold mb-2">No saved items</h2>
        <p className="text-sm text-muted-foreground mb-4">Tap the ♡ to save items you love</p>
        <Link to="/" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-semibold">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-md flex items-center gap-3 px-4 py-3 border-b">
        <Link to="/"><ArrowLeft size={22} /></Link>
        <h1 className="font-display text-lg font-bold">Wishlist ({wishlistProducts.length})</h1>
      </div>
      <div className="px-4 py-4 grid grid-cols-2 gap-3">
        {wishlistProducts.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

export default Wishlist;
