import { useState, useMemo } from "react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Link } from "react-router-dom";
import { ArrowLeft, SlidersHorizontal, X } from "lucide-react";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = products;
    if (query) {
      const q = query.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q) || p.category.includes(q) || p.description.toLowerCase().includes(q));
    }
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }
    if (sortBy === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [query, selectedCategory, sortBy]);

  return (
    <div className="pb-20">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-md px-4 py-3 border-b">
        <div className="flex items-center gap-3">
          <Link to="/"><ArrowLeft size={22} /></Link>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="flex-1 bg-muted rounded-xl px-4 py-2.5 text-sm"
            autoFocus
          />
          <button onClick={() => setShowFilters(!showFilters)} className="p-2 bg-muted rounded-xl">
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {showFilters && (
          <div className="mt-3 animate-fade-up">
            <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border ${selectedCategory === "all" ? "bg-primary text-primary-foreground border-primary" : "border-border"}`}
              >All</button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border ${selectedCategory === c.id ? "bg-primary text-primary-foreground border-primary" : "border-border"}`}
                >{c.name}</button>
              ))}
            </div>
            <div className="flex gap-2">
              {[
                { val: "default", label: "Default" },
                { val: "price-low", label: "Price ↑" },
                { val: "price-high", label: "Price ↓" },
                { val: "rating", label: "Rating" },
              ].map((s) => (
                <button
                  key={s.val}
                  onClick={() => setSortBy(s.val)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-medium border ${sortBy === s.val ? "bg-primary text-primary-foreground border-primary" : "border-border"}`}
                >{s.label}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="px-4 py-4">
        <p className="text-xs text-muted-foreground mb-3">{filtered.length} products found</p>
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
