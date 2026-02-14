import { useStore } from "@/store/useStore";
import { getProductById } from "@/data/products";
import ProductCard from "./ProductCard";
import { Clock } from "lucide-react";

const RecentlyViewed = () => {
  const { recentlyViewed } = useStore();
  const recentProducts = recentlyViewed
    .map((id) => getProductById(id))
    .filter(Boolean)
    .slice(0, 8);

  if (recentProducts.length === 0) return null;

  return (
    <section className="px-4 mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Clock size={16} className="text-primary" />
        <h3 className="font-display text-lg font-bold">Recently Viewed</h3>
      </div>
      <div className="flex gap-3 overflow-x-auto hide-scrollbar">
        {recentProducts.map((p) => (
          <div key={p!.id} className="flex-shrink-0 w-36">
            <ProductCard product={p!} size="small" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentlyViewed;
