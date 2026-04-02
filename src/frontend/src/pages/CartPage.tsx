import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/AppContext";

const COUPONS: Record<string, number> = {
  CRICKET10: 0.1,
  HERO20: 0.2,
};

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState("");

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (COUPONS[code]) {
      setAppliedCoupon(code);
      setCouponError("");
      toast.success(`Coupon ${code} applied! ${COUPONS[code] * 100}% off`);
    } else {
      setCouponError("Invalid coupon code. Try CRICKET10 or HERO20");
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
  };

  const shipping = cartTotal > 1000 ? 0 : 99;
  const discount = appliedCoupon ? cartTotal * COUPONS[appliedCoupon] : 0;
  const total = cartTotal - discount + shipping;

  if (cartItems.length === 0) {
    return (
      <main
        className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background"
        data-ocid="cart.empty_state"
      >
        <div className="text-8xl">🛒</div>
        <h2 className="text-2xl font-display font-bold">Your cart is empty</h2>
        <p className="text-muted-foreground text-sm">
          Add some cricket gear to get started!
        </p>
        <Link to="/products">
          <Button
            className="bg-cricket-green text-white hover:bg-cricket-green-hover font-bold px-8"
            data-ocid="cart.primary_button"
          >
            Continue Shopping
          </Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        <h1 className="text-2xl font-display font-bold uppercase tracking-wider mb-6">
          Shopping <span className="text-cricket-green">Cart</span>
          <span className="text-muted-foreground text-base font-normal ml-3">
            ({cartItems.length} items)
          </span>
        </h1>

        <div
          className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8"
          data-ocid="cart.section"
        >
          {/* Cart Items */}
          <div className="space-y-4">
            {cartItems.map((item, i) => (
              <div
                key={item.product.id}
                className="bg-card border border-cricket-border rounded-xl p-4 flex gap-4"
                data-ocid={`cart.item.${i + 1}`}
              >
                <Link
                  to="/products/$id"
                  params={{ id: String(item.product.id) }}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg bg-cricket-off-white flex-shrink-0"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-muted-foreground font-semibold">
                        {item.product.brand}
                      </p>
                      <Link
                        to="/products/$id"
                        params={{ id: String(item.product.id) }}
                      >
                        <p className="text-sm font-semibold line-clamp-2 hover:text-cricket-green">
                          {item.product.name}
                        </p>
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removeFromCart(item.product.id);
                        toast.success("Item removed");
                      }}
                      className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                      data-ocid={`cart.delete_button.${i + 1}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-cricket-border rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="px-2.5 py-1.5 hover:bg-muted transition-colors"
                        data-ocid={`cart.toggle.${i + 1}`}
                      >
                        <Minus size={13} />
                      </button>
                      <span className="px-3 py-1.5 text-sm font-bold border-x border-cricket-border">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="px-2.5 py-1.5 hover:bg-muted transition-colors"
                        data-ocid={`cart.toggle.${i + 1}`}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <span className="font-bold text-sm">
                      ₹
                      {(item.product.price * item.quantity).toLocaleString(
                        "en-IN",
                      )}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            {/* Coupon */}
            <div className="bg-card border border-cricket-border rounded-xl p-5">
              <h3 className="font-bold text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
                <Tag size={16} className="text-cricket-green" /> Apply Coupon
              </h3>
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-cricket-green-light rounded-lg px-3 py-2">
                  <span className="text-cricket-green font-bold text-sm">
                    {appliedCoupon} applied!
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-cricket-green text-xs hover:underline"
                    data-ocid="cart.secondary_button"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => {
                      setCouponCode(e.target.value);
                      setCouponError("");
                    }}
                    className="text-sm h-9"
                    data-ocid="cart.input"
                  />
                  <Button
                    onClick={handleApplyCoupon}
                    className="bg-cricket-green text-white h-9 px-4 text-sm font-bold"
                    data-ocid="cart.primary_button"
                  >
                    Apply
                  </Button>
                </div>
              )}
              {couponError && (
                <p
                  className="text-cricket-red text-xs mt-2"
                  data-ocid="cart.error_state"
                >
                  {couponError}
                </p>
              )}
              <p className="text-xs text-muted-foreground mt-2">
                Try: CRICKET10 (10%) or HERO20 (20%)
              </p>
            </div>

            {/* Summary */}
            <div className="bg-card border border-cricket-border rounded-xl p-5 space-y-3">
              <h3 className="font-bold text-sm uppercase tracking-wide mb-1">
                Order Summary
              </h3>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-cricket-green">
                  <span>Discount ({appliedCoupon})</span>
                  <span>-₹{discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span
                  className={
                    shipping === 0
                      ? "text-cricket-green font-medium"
                      : "font-medium"
                  }
                >
                  {shipping === 0 ? "FREE" : `₹${shipping}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-muted-foreground">
                  Free shipping on orders above ₹1,000
                </p>
              )}
              <Separator />
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span className="text-lg">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
              <Link to="/checkout">
                <Button
                  className="w-full bg-cricket-green text-white hover:bg-cricket-green-hover font-bold h-11 mt-2"
                  data-ocid="cart.submit_button"
                >
                  <ShoppingBag size={18} className="mr-2" />
                  Proceed to Checkout
                </Button>
              </Link>
              <Link to="/products">
                <Button
                  variant="outline"
                  className="w-full border-cricket-border"
                  data-ocid="cart.secondary_button"
                >
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
