import { c as createLucideIcon, B as useCart, r as reactExports, j as jsxRuntimeExports, L as Link, K as ue, I as Input } from "./index-D-wXii3x.js";
import { B as Button } from "./button-DGZrV6Ck.js";
import { S as Separator } from "./separator-CPINfPCi.js";
import { T as Trash2 } from "./trash-2-BKMJb52R.js";
import { M as Minus } from "./minus-BKUqHPd6.js";
import { P as Plus } from "./plus-BBOQkle2.js";
import { S as ShoppingBag } from "./shopping-bag-BApMJdB6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const COUPONS = {
  CRICKET10: 0.1,
  HERO20: 0.2
};
function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [couponCode, setCouponCode] = reactExports.useState("");
  const [appliedCoupon, setAppliedCoupon] = reactExports.useState(null);
  const [couponError, setCouponError] = reactExports.useState("");
  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (COUPONS[code]) {
      setAppliedCoupon(code);
      setCouponError("");
      ue.success(`Coupon ${code} applied! ${COUPONS[code] * 100}% off`);
    } else {
      setCouponError("Invalid coupon code. Try CRICKET10 or HERO20");
    }
  };
  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
  };
  const shipping = cartTotal > 1e3 ? 0 : 99;
  const discount = appliedCoupon ? cartTotal * COUPONS[appliedCoupon] : 0;
  const total = cartTotal - discount + shipping;
  if (cartItems.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "main",
      {
        className: "min-h-screen flex flex-col items-center justify-center gap-6 bg-background",
        "data-ocid": "cart.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-8xl", children: "🛒" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold", children: "Your cart is empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Add some cricket gear to get started!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "bg-cricket-green text-white hover:bg-cricket-green-hover font-bold px-8",
              "data-ocid": "cart.primary_button",
              children: "Continue Shopping"
            }
          ) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "min-h-screen bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-display font-bold uppercase tracking-wider mb-6", children: [
      "Shopping ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "Cart" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-base font-normal ml-3", children: [
        "(",
        cartItems.length,
        " items)"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8",
        "data-ocid": "cart.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: cartItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-cricket-border rounded-xl p-4 flex gap-4",
              "data-ocid": `cart.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/products/$id",
                    params: { id: String(item.product.id) },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: item.product.image,
                        alt: item.product.name,
                        className: "w-20 h-20 object-cover rounded-lg bg-cricket-off-white flex-shrink-0"
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold", children: item.product.brand }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: "/products/$id",
                          params: { id: String(item.product.id) },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold line-clamp-2 hover:text-cricket-green", children: item.product.name })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          removeFromCart(item.product.id);
                          ue.success("Item removed");
                        },
                        className: "text-muted-foreground hover:text-destructive transition-colors flex-shrink-0",
                        "data-ocid": `cart.delete_button.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-cricket-border rounded-lg overflow-hidden", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => updateQuantity(item.product.id, item.quantity - 1),
                          className: "px-2.5 py-1.5 hover:bg-muted transition-colors",
                          "data-ocid": `cart.toggle.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 13 })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-3 py-1.5 text-sm font-bold border-x border-cricket-border", children: item.quantity }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => updateQuantity(item.product.id, item.quantity + 1),
                          className: "px-2.5 py-1.5 hover:bg-muted transition-colors",
                          "data-ocid": `cart.toggle.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-sm", children: [
                      "₹",
                      (item.product.price * item.quantity).toLocaleString(
                        "en-IN"
                      )
                    ] })
                  ] })
                ] })
              ]
            },
            item.product.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-cricket-border rounded-xl p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-bold text-sm uppercase tracking-wide mb-3 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 16, className: "text-cricket-green" }),
                " Apply Coupon"
              ] }),
              appliedCoupon ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-cricket-green-light rounded-lg px-3 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-cricket-green font-bold text-sm", children: [
                  appliedCoupon,
                  " applied!"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: removeCoupon,
                    className: "text-cricket-green text-xs hover:underline",
                    "data-ocid": "cart.secondary_button",
                    children: "Remove"
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "Enter coupon code",
                    value: couponCode,
                    onChange: (e) => {
                      setCouponCode(e.target.value);
                      setCouponError("");
                    },
                    className: "text-sm h-9",
                    "data-ocid": "cart.input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: handleApplyCoupon,
                    className: "bg-cricket-green text-white h-9 px-4 text-sm font-bold",
                    "data-ocid": "cart.primary_button",
                    children: "Apply"
                  }
                )
              ] }),
              couponError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-cricket-red text-xs mt-2",
                  "data-ocid": "cart.error_state",
                  children: couponError
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2", children: "Try: CRICKET10 (10%) or HERO20 (20%)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-cricket-border rounded-xl p-5 space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-sm uppercase tracking-wide mb-1", children: "Order Summary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                  "₹",
                  cartTotal.toLocaleString("en-IN")
                ] })
              ] }),
              discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-cricket-green", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Discount (",
                  appliedCoupon,
                  ")"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "-₹",
                  discount.toLocaleString("en-IN")
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: shipping === 0 ? "text-cricket-green font-medium" : "font-medium",
                    children: shipping === 0 ? "FREE" : `₹${shipping}`
                  }
                )
              ] }),
              shipping > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Free shipping on orders above ₹1,000" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg", children: [
                  "₹",
                  total.toLocaleString("en-IN")
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/checkout", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "w-full bg-cricket-green text-white hover:bg-cricket-green-hover font-bold h-11 mt-2",
                  "data-ocid": "cart.submit_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 18, className: "mr-2" }),
                    "Proceed to Checkout"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  className: "w-full border-cricket-border",
                  "data-ocid": "cart.secondary_button",
                  children: "Continue Shopping"
                }
              ) })
            ] })
          ] })
        ]
      }
    )
  ] }) });
}
export {
  CartPage as default
};
