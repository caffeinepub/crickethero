import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle, CreditCard, Lock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/AppContext";

function generateOrderId() {
  return `CH-${Date.now().toString(36).toUpperCase().slice(-8)}`;
}

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/))
      newErrors.email = "Valid email required";
    if (!form.phone.match(/^[0-9]{10}$/))
      newErrors.phone = "10-digit phone number required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!form.pincode.match(/^[0-9]{6}$/))
      newErrors.pincode = "6-digit PIN code required";
    if (!form.cardNumber.replace(/\s/g, "").match(/^[0-9]{16}$/))
      newErrors.cardNumber = "16-digit card number required";
    if (!form.expiry.match(/^(0[1-9]|1[0-2])\/[0-9]{2}$/))
      newErrors.expiry = "Format: MM/YY";
    if (!form.cvv.match(/^[0-9]{3}$/)) newErrors.cvv = "3-digit CVV required";
    return newErrors;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setLoading(true);
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const id = generateOrderId();
    setOrderId(id);
    clearCart();
    setOrderConfirmed(true);
    setLoading(false);
    toast.success("Order placed successfully!");
  };

  const shipping = cartTotal > 1000 ? 0 : 99;
  const total = cartTotal + shipping;

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        {/* Order Confirmed Modal */}
        <AnimatePresence>
          {orderConfirmed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
              data-ocid="checkout.modal"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="bg-card rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
              >
                <div className="flex justify-center mb-4">
                  <CheckCircle size={64} className="text-cricket-green" />
                </div>
                <h2 className="text-2xl font-display font-black uppercase mb-2">
                  Order Placed!
                </h2>
                <p className="text-muted-foreground text-sm mb-4">
                  Thank you for shopping with CricketHero! Your order has been
                  confirmed.
                </p>
                <div className="bg-cricket-green-light rounded-xl px-6 py-4 mb-6">
                  <p className="text-xs text-cricket-muted uppercase tracking-wider mb-1">
                    Order ID
                  </p>
                  <p className="text-xl font-display font-black text-cricket-green">
                    {orderId}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground mb-6">
                  A confirmation email will be sent to {form.email}. Expected
                  delivery: 3-5 business days.
                </p>
                <Button
                  onClick={() => navigate({ to: "/" })}
                  className="bg-cricket-green text-white hover:bg-cricket-green-hover w-full font-bold"
                  data-ocid="checkout.confirm_button"
                >
                  Continue Shopping
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <h1 className="text-2xl font-display font-bold uppercase tracking-wider mb-6">
          Check<span className="text-cricket-green">out</span>
        </h1>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
            {/* Left: Form */}
            <div className="space-y-6">
              {/* Shipping */}
              <div className="bg-card border border-cricket-border rounded-xl p-6">
                <h2 className="font-bold text-sm uppercase tracking-wider mb-5">
                  Shipping Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Label
                      htmlFor="fullName"
                      className="text-xs font-semibold mb-1.5 block"
                    >
                      Full Name
                    </Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Rahul Sharma"
                      data-ocid="checkout.input"
                    />
                    {errors.fullName && (
                      <p
                        className="text-cricket-red text-xs mt-1"
                        data-ocid="checkout.error_state"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor="email"
                      className="text-xs font-semibold mb-1.5 block"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="rahul@example.com"
                      data-ocid="checkout.input"
                    />
                    {errors.email && (
                      <p
                        className="text-cricket-red text-xs mt-1"
                        data-ocid="checkout.error_state"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor="phone"
                      className="text-xs font-semibold mb-1.5 block"
                    >
                      Phone
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      data-ocid="checkout.input"
                    />
                    {errors.phone && (
                      <p
                        className="text-cricket-red text-xs mt-1"
                        data-ocid="checkout.error_state"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <Label
                      htmlFor="address"
                      className="text-xs font-semibold mb-1.5 block"
                    >
                      Address
                    </Label>
                    <Input
                      id="address"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="123, MG Road, Apartment 4B"
                      data-ocid="checkout.input"
                    />
                    {errors.address && (
                      <p
                        className="text-cricket-red text-xs mt-1"
                        data-ocid="checkout.error_state"
                      >
                        {errors.address}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor="city"
                      className="text-xs font-semibold mb-1.5 block"
                    >
                      City
                    </Label>
                    <Input
                      id="city"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="Mumbai"
                      data-ocid="checkout.input"
                    />
                    {errors.city && (
                      <p
                        className="text-cricket-red text-xs mt-1"
                        data-ocid="checkout.error_state"
                      >
                        {errors.city}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor="state"
                      className="text-xs font-semibold mb-1.5 block"
                    >
                      State
                    </Label>
                    <Input
                      id="state"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      placeholder="Maharashtra"
                      data-ocid="checkout.input"
                    />
                    {errors.state && (
                      <p
                        className="text-cricket-red text-xs mt-1"
                        data-ocid="checkout.error_state"
                      >
                        {errors.state}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor="pincode"
                      className="text-xs font-semibold mb-1.5 block"
                    >
                      PIN Code
                    </Label>
                    <Input
                      id="pincode"
                      name="pincode"
                      value={form.pincode}
                      onChange={handleChange}
                      placeholder="400001"
                      data-ocid="checkout.input"
                    />
                    {errors.pincode && (
                      <p
                        className="text-cricket-red text-xs mt-1"
                        data-ocid="checkout.error_state"
                      >
                        {errors.pincode}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor="country"
                      className="text-xs font-semibold mb-1.5 block"
                    >
                      Country
                    </Label>
                    <Input
                      id="country"
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      placeholder="India"
                      data-ocid="checkout.input"
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-card border border-cricket-border rounded-xl p-6">
                <h2 className="font-bold text-sm uppercase tracking-wider mb-1 flex items-center gap-2">
                  <Lock size={14} className="text-cricket-green" /> Payment
                  Details
                </h2>
                <p className="text-xs text-muted-foreground mb-5">
                  Your payment information is secure and encrypted.
                </p>
                <div className="space-y-4">
                  <div>
                    <Label
                      htmlFor="cardNumber"
                      className="text-xs font-semibold mb-1.5 block"
                    >
                      <CreditCard size={13} className="inline mr-1" /> Card
                      Number
                    </Label>
                    <Input
                      id="cardNumber"
                      name="cardNumber"
                      value={form.cardNumber}
                      onChange={(e) => {
                        const val = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 16);
                        setForm((prev) => ({ ...prev, cardNumber: val }));
                        if (errors.cardNumber)
                          setErrors((prev) => ({ ...prev, cardNumber: "" }));
                      }}
                      placeholder="1234 5678 9012 3456"
                      maxLength={16}
                      data-ocid="checkout.input"
                    />
                    {errors.cardNumber && (
                      <p
                        className="text-cricket-red text-xs mt-1"
                        data-ocid="checkout.error_state"
                      >
                        {errors.cardNumber}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="expiry"
                        className="text-xs font-semibold mb-1.5 block"
                      >
                        Expiry (MM/YY)
                      </Label>
                      <Input
                        id="expiry"
                        name="expiry"
                        value={form.expiry}
                        onChange={handleChange}
                        placeholder="12/28"
                        maxLength={5}
                        data-ocid="checkout.input"
                      />
                      {errors.expiry && (
                        <p
                          className="text-cricket-red text-xs mt-1"
                          data-ocid="checkout.error_state"
                        >
                          {errors.expiry}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label
                        htmlFor="cvv"
                        className="text-xs font-semibold mb-1.5 block"
                      >
                        CVV
                      </Label>
                      <Input
                        id="cvv"
                        name="cvv"
                        type="password"
                        value={form.cvv}
                        onChange={handleChange}
                        placeholder="•••"
                        maxLength={3}
                        data-ocid="checkout.input"
                      />
                      {errors.cvv && (
                        <p
                          className="text-cricket-red text-xs mt-1"
                          data-ocid="checkout.error_state"
                        >
                          {errors.cvv}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Order Summary */}
            <div>
              <div className="bg-card border border-cricket-border rounded-xl p-5 sticky top-24">
                <h2 className="font-bold text-sm uppercase tracking-wider mb-4">
                  Order Summary
                </h2>
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-3"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover rounded-lg bg-cricket-off-white"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold line-clamp-1">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          x{item.quantity}
                        </p>
                      </div>
                      <span className="text-xs font-bold flex-shrink-0">
                        ₹
                        {(item.product.price * item.quantity).toLocaleString(
                          "en-IN",
                        )}
                      </span>
                    </div>
                  ))}
                </div>
                <Separator className="mb-4" />
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span
                      className={shipping === 0 ? "text-cricket-green" : ""}
                    >
                      {shipping === 0 ? "FREE" : `₹${shipping}`}
                    </span>
                  </div>
                </div>
                <Separator className="mb-4" />
                <div className="flex justify-between font-bold text-base mb-5">
                  <span>Total</span>
                  <span>₹{total.toLocaleString("en-IN")}</span>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-cricket-green text-white hover:bg-cricket-green-hover font-bold h-11"
                  disabled={loading || cartItems.length === 0}
                  data-ocid="checkout.submit_button"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="animate-spin h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeDasharray="30 70"
                        />
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    <>
                      <Lock size={16} className="mr-2" /> Place Order
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
