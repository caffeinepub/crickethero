import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { StarRating } from "../components/ProductCard";
import { useCart, useWishlist } from "../context/AppContext";
import { PRODUCTS } from "../data/products";

export default function WishlistPage() {
  const { wishlistIds, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        <h1 className="text-2xl font-display font-bold uppercase tracking-wider mb-6">
          My <span className="text-cricket-green">Wishlist</span>
          <span className="text-muted-foreground text-base font-normal ml-3">
            ({wishlistProducts.length} items)
          </span>
        </h1>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-20" data-ocid="wishlist.empty_state">
            <div className="text-8xl mb-4">♥️</div>
            <h2 className="text-2xl font-display font-bold mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              Browse our collection and add your favourite products!
            </p>
            <Link to="/products">
              <Button
                className="bg-cricket-green text-white hover:bg-cricket-green-hover font-bold px-8"
                data-ocid="wishlist.primary_button"
              >
                Browse Products
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {wishlistProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                className="bg-card border border-cricket-border rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow"
                data-ocid={`wishlist.item.${i + 1}`}
              >
                <Link to="/products/$id" params={{ id: String(product.id) }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover bg-cricket-off-white"
                  />
                </Link>
                <div className="p-4">
                  <p className="text-xs font-semibold text-muted-foreground mb-1">
                    {product.brand}
                  </p>
                  <Link to="/products/$id" params={{ id: String(product.id) }}>
                    <h3 className="text-sm font-semibold line-clamp-2 hover:text-cricket-green mb-2">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 mb-3">
                    <StarRating rating={product.rating} />
                    <span className="text-xs text-muted-foreground">
                      ({product.reviewCount})
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-bold text-base">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through">
                        ₹{product.originalPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        addToCart(product);
                        toast.success("Added to cart!");
                      }}
                      className="flex-1 bg-foreground text-background hover:bg-cricket-green text-xs font-bold h-9"
                      data-ocid={`wishlist.secondary_button.${i + 1}`}
                    >
                      <ShoppingCart size={14} className="mr-1.5" />
                      Add to Cart
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        toggleWishlist(product.id);
                        toast.success("Removed from wishlist");
                      }}
                      className="px-3 h-9 border-cricket-red text-cricket-red hover:bg-cricket-red hover:text-white"
                      data-ocid={`wishlist.delete_button.${i + 1}`}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
