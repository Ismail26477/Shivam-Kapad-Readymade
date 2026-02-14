import { Product } from "@/data/products";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useStore } from "@/store/useStore";

interface ProductCardProps {
  product: Product;
  size?: "default" | "small";
}

const ProductCard = ({ product, size = "default" }: ProductCardProps) => {
  const { toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative animate-fade-up">
      <Link to={`/product/${product.id}`}>
        <div className={`relative overflow-hidden rounded-lg bg-muted ${size === "small" ? "aspect-[3/4]" : "aspect-[3/4]"}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {product.badge && (
            <span
              className={`absolute top-2 left-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                product.badge === "sale"
                  ? "bg-sale text-sale-foreground"
                  : product.badge === "genz"
                  ? "bg-genz text-genz-foreground"
                  : product.badge === "new"
                  ? "bg-success text-success-foreground"
                  : "bg-gold text-gold-foreground"
              }`}
            >
              {product.badge === "genz" ? "Gen-Z" : product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute top-2 right-2 bg-sale text-sale-foreground text-[10px] font-bold px-1.5 py-0.5 rounded">
              -{discount}%
            </span>
          )}
        </div>
      </Link>
      <button
        onClick={() => toggleWishlist(product.id)}
        className="absolute top-2 right-2 z-10 p-1.5 bg-background/80 backdrop-blur-sm rounded-full"
        style={discount > 0 ? { top: "2rem" } : {}}
      >
        <Heart
          size={16}
          className={wishlisted ? "fill-accent text-accent" : "text-foreground"}
        />
      </button>
      <div className="mt-2 px-0.5">
        <p className="text-sm font-medium line-clamp-2 leading-tight">{product.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-sm font-bold">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="text-xs text-gold">★</span>
          <span className="text-xs text-muted-foreground">
            {product.rating} ({product.reviews})
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
