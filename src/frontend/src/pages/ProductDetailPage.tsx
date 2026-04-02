import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Link, useParams } from "@tanstack/react-router";
import {
  Heart,
  Minus,
  Package,
  Plus,
  Share2,
  Shield,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { StarRating } from "../components/ProductCard";
import { useAuth, useCart, useWishlist } from "../context/AppContext";
import { PRODUCTS, REVIEWS } from "../data/products";

export default function ProductDetailPage() {
  const params = useParams({ strict: false }) as { id: string };
  const productId = Number(params.id);
  const product = PRODUCTS.find((p) => p.id === productId);

  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { user } = useAuth();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [localReviews, setLocalReviews] = useState(() =>
    REVIEWS.filter((r) => r.productId === productId),
  );

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">🏏</div>
        <h2 className="text-xl font-bold">Product not found</h2>
        <Link to="/products">
          <Button className="bg-cricket-green text-white">
            Browse Products
          </Button>
        </Link>
      </div>
    );
  }

  // Use same image repeated for thumbnails
  const images = [product.image, product.image, product.image, product.image];
  const wishlisted = isWishlisted(product.id);
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlist = () => {
    toggleWishlist(product.id);
    toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist!");
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    const newReview = {
      id: Date.now(),
      productId: product.id,
      userName: user?.name || "Anonymous",
      rating: reviewRating,
      comment: reviewText,
      date: new Date().toISOString().split("T")[0],
    };
    setLocalReviews((prev) => [newReview, ...prev]);
    setReviewText("");
    setReviewRating(5);
    toast.success("Review submitted!");
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
          <Link
            to="/"
            className="hover:text-cricket-green"
            data-ocid="breadcrumb.link"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            to="/products"
            className="hover:text-cricket-green"
            data-ocid="breadcrumb.link"
          >
            Products
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium line-clamp-1">
            {product.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Images */}
          <div className="space-y-3">
            <motion.div
              className="bg-cricket-off-white rounded-2xl overflow-hidden aspect-square border border-cricket-border"
              layout
            >
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-2">
              {images.map((thumbImg, i) => (
                <button
                  key={["t1", "t2", "t3", "t4"][i]}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={`rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i
                      ? "border-cricket-green"
                      : "border-cricket-border hover:border-cricket-green/50"
                  }`}
                  data-ocid={`product.item.${i + 1}`}
                >
                  <img
                    src={thumbImg}
                    alt=""
                    className="w-full h-16 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-cricket-green-light text-cricket-green border-0 text-xs font-semibold">
                  {product.category}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {product.brand}
                </Badge>
                {product.isNew && (
                  <Badge className="bg-cricket-green text-white text-xs">
                    NEW
                  </Badge>
                )}
                {discount > 0 && (
                  <Badge className="bg-cricket-red text-white text-xs">
                    -{discount}% OFF
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl font-display font-bold leading-snug">
                {product.name}
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={18}
                    className={
                      s <= Math.round(product.rating)
                        ? "text-cricket-star fill-cricket-star"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <span className="font-bold text-sm">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-muted-foreground text-sm">
                ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3">
              <span className="text-3xl font-display font-black">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
              {discount > 0 && (
                <span className="text-cricket-green text-sm font-bold">
                  Save ₹
                  {(product.originalPrice! - product.price).toLocaleString(
                    "en-IN",
                  )}
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  product.stock > 10
                    ? "bg-cricket-green"
                    : product.stock > 0
                      ? "bg-yellow-500"
                      : "bg-red-500"
                }`}
              />
              <span className="text-sm font-semibold">
                {product.stock > 10
                  ? "In Stock"
                  : product.stock > 0
                    ? `Only ${product.stock} left`
                    : "Out of Stock"}
              </span>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-3">
              <Label className="text-sm font-semibold">Quantity</Label>
              <div className="flex items-center border border-cricket-border rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 hover:bg-muted transition-colors"
                  data-ocid="product.toggle"
                >
                  <Minus size={14} />
                </button>
                <span className="px-4 py-2 font-bold text-sm border-x border-cricket-border">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                  className="px-3 py-2 hover:bg-muted transition-colors"
                  data-ocid="product.toggle"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 bg-cricket-black text-white hover:bg-cricket-green transition-colors font-bold h-11"
                data-ocid="product.primary_button"
              >
                <ShoppingCart size={18} className="mr-2" />
                ADD TO CART
              </Button>
              <Button
                variant="outline"
                onClick={handleWishlist}
                className={`h-11 px-4 border-cricket-border ${
                  wishlisted ? "border-cricket-red text-cricket-red" : ""
                }`}
                data-ocid="product.toggle"
              >
                <Heart
                  size={18}
                  className={
                    wishlisted ? "fill-cricket-red text-cricket-red" : ""
                  }
                />
              </Button>
              <Button
                variant="outline"
                className="h-11 px-4 border-cricket-border"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast.success("Link copied!");
                }}
                data-ocid="product.secondary_button"
              >
                <Share2 size={18} />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: Package, text: "Secure Packaging" },
                { icon: Truck, text: "Fast Delivery" },
                { icon: Shield, text: "Genuine Product" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="bg-cricket-off-white rounded-xl p-3 text-center border border-cricket-border"
                >
                  <Icon size={20} className="text-cricket-green mx-auto mb-1" />
                  <p className="text-[10px] font-semibold">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs: Description & Specifications */}
        <div className="mt-10">
          <Tabs defaultValue="description">
            <TabsList className="mb-4">
              <TabsTrigger value="description" data-ocid="product.tab">
                Description
              </TabsTrigger>
              <TabsTrigger value="specs" data-ocid="product.tab">
                Specifications
              </TabsTrigger>
              <TabsTrigger value="reviews" data-ocid="product.tab">
                Reviews ({localReviews.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description">
              <div className="bg-card border border-cricket-border rounded-xl p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
              </div>
            </TabsContent>

            <TabsContent value="specs">
              <div className="bg-card border border-cricket-border rounded-xl p-6">
                <table className="w-full text-sm">
                  <tbody>
                    {Object.entries(product.specifications).map(
                      ([key, val], i) => (
                        <tr
                          key={key}
                          className={i % 2 === 0 ? "bg-cricket-off-white" : ""}
                        >
                          <td className="py-2.5 px-4 font-semibold w-1/3 rounded-l-lg">
                            {key}
                          </td>
                          <td className="py-2.5 px-4 text-muted-foreground rounded-r-lg">
                            {val}
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="reviews">
              <div className="space-y-4">
                {/* Review List */}
                {localReviews.length === 0 ? (
                  <div
                    className="text-center py-8 text-muted-foreground"
                    data-ocid="reviews.empty_state"
                  >
                    No reviews yet. Be the first to review!
                  </div>
                ) : (
                  localReviews.map((review, i) => (
                    <motion.div
                      key={review.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-card border border-cricket-border rounded-xl p-5"
                      data-ocid={`reviews.item.${i + 1}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <span className="font-semibold text-sm">
                            {review.userName}
                          </span>
                          <div className="flex items-center gap-1 mt-0.5">
                            <StarRating rating={review.rating} />
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {review.date}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {review.comment}
                      </p>
                    </motion.div>
                  ))
                )}

                {/* Add Review Form */}
                {user ? (
                  <form
                    onSubmit={handleSubmitReview}
                    className="bg-card border border-cricket-border rounded-xl p-5 space-y-4"
                    data-ocid="reviews.section"
                  >
                    <h3 className="font-bold text-sm uppercase tracking-wider">
                      Write a Review
                    </h3>
                    {/* Star Selector */}
                    <div>
                      <Label className="text-xs font-semibold mb-2 block">
                        Your Rating
                      </Label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setReviewRating(s)}
                            data-ocid={`reviews.toggle.${s}`}
                          >
                            <Star
                              size={24}
                              className={
                                s <= reviewRating
                                  ? "text-cricket-star fill-cricket-star"
                                  : "text-gray-300"
                              }
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label
                        htmlFor="review-comment"
                        className="text-xs font-semibold mb-2 block"
                      >
                        Your Review
                      </Label>
                      <Textarea
                        id="review-comment"
                        placeholder="Share your experience with this product..."
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        rows={3}
                        data-ocid="reviews.textarea"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="bg-cricket-green text-white hover:bg-cricket-green-hover"
                      data-ocid="reviews.submit_button"
                    >
                      Submit Review
                    </Button>
                  </form>
                ) : (
                  <div className="bg-card border border-cricket-border rounded-xl p-5 text-center">
                    <p className="text-sm text-muted-foreground mb-3">
                      Please log in to write a review
                    </p>
                    <Link to="/login">
                      <Button
                        className="bg-cricket-green text-white"
                        data-ocid="reviews.primary_button"
                      >
                        Login
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </main>
  );
}
