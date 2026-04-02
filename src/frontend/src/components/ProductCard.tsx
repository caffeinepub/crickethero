import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "../context/AppContext";
import { useWishlist } from "../context/AppContext";
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={13}
          className={
            star <= Math.round(rating)
              ? "text-cricket-star fill-cricket-star"
              : "text-gray-300"
          }
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product, index = 1 }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
    toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist!");
  };

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  return (
    <Link
      to="/products/$id"
      params={{ id: String(product.id) }}
      data-ocid={`product.item.${index}`}
    >
      <div className="group bg-card border border-cricket-border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 h-full flex flex-col">
        {/* Image */}
        <div className="relative bg-cricket-off-white overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <Badge className="bg-cricket-green text-white text-[10px] font-bold px-2 py-0.5">
                NEW
              </Badge>
            )}
            {discount > 0 && (
              <Badge className="bg-cricket-red text-white text-[10px] font-bold px-2 py-0.5">
                -{discount}%
              </Badge>
            )}
          </div>
          {/* Wishlist */}
          <button
            type="button"
            onClick={handleWishlist}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 hover:bg-white shadow transition-colors"
            aria-label="Toggle wishlist"
            data-ocid={`product.toggle.${index}`}
          >
            <Heart
              size={16}
              className={
                wishlisted
                  ? "text-cricket-red fill-cricket-red"
                  : "text-gray-500"
              }
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1 gap-2">
          <div className="text-[11px] font-semibold text-cricket-muted uppercase tracking-wide">
            {product.brand}
          </div>
          <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 flex-1">
            {product.name}
          </h3>
          {/* Rating */}
          <div className="flex items-center gap-2">
            <StarRating rating={product.rating} />
            <span className="text-xs text-cricket-muted">
              ({product.reviewCount})
            </span>
          </div>
          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-foreground">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-cricket-muted line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          {/* Add to Cart */}
          <Button
            onClick={handleAddToCart}
            className="w-full bg-foreground text-background hover:bg-cricket-green transition-colors text-xs font-bold tracking-wide h-9 mt-1"
            data-ocid={`product.secondary_button.${index}`}
          >
            <ShoppingCart size={14} className="mr-1.5" />
            ADD TO CART
          </Button>
        </div>
      </div>
    </Link>
  );
}

export { StarRating };
