import { useParams, Link } from "react-router-dom";
import { getProductsByCategory, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { ArrowLeft } from "lucide-react";

const CategoryPage = () => {
  const { id } = useParams<{ id: string }>();
  const category = categories.find((c) => c.id === id);
  const prods = getProductsByCategory(id || "");

  return (
    <div className="pb-20">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-md flex items-center gap-3 px-4 py-3 border-b">
        <Link to="/"><ArrowLeft size={22} /></Link>
        <h1 className="font-display text-lg font-bold">{category?.name || "Category"}</h1>
        <span className="text-xs text-muted-foreground ml-auto">{prods.length} items</span>
      </div>
      <div className="px-4 py-4 grid grid-cols-2 gap-3">
        {prods.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      {prods.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p>No products in this category yet</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
