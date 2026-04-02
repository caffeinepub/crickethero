import { c as createLucideIcon, B as useCart, E as useWishlist, j as jsxRuntimeExports, L as Link, J as Heart, H as ShoppingCart, K as ue } from "./index-D-wXii3x.js";
import { B as Badge } from "./products-B9x6pOsQ.js";
import { B as Button } from "./button-DGZrV6Ck.js";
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
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
function StarRating({ rating }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Star,
    {
      size: 13,
      className: star <= Math.round(rating) ? "text-cricket-star fill-cricket-star" : "text-gray-300"
    },
    star
  )) });
}
function ProductCard({ product, index = 1 }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    ue.success(`${product.name} added to cart!`);
  };
  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product.id);
    ue.success(wishlisted ? "Removed from wishlist" : "Added to wishlist!");
  };
  const discount = product.originalPrice ? Math.round(
    (product.originalPrice - product.price) / product.originalPrice * 100
  ) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: "/products/$id",
      params: { id: String(product.id) },
      "data-ocid": `product.item.${index}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group bg-card border border-cricket-border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 h-full flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-cricket-off-white overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.image,
              alt: product.name,
              className: "w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 left-2 flex flex-col gap-1", children: [
            product.isNew && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-cricket-green text-white text-[10px] font-bold px-2 py-0.5", children: "NEW" }),
            discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-cricket-red text-white text-[10px] font-bold px-2 py-0.5", children: [
              "-",
              discount,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleWishlist,
              className: "absolute top-2 right-2 p-1.5 rounded-full bg-white/90 hover:bg-white shadow transition-colors",
              "aria-label": "Toggle wishlist",
              "data-ocid": `product.toggle.${index}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Heart,
                {
                  size: 16,
                  className: wishlisted ? "text-cricket-red fill-cricket-red" : "text-gray-500"
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col flex-1 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-semibold text-cricket-muted uppercase tracking-wide", children: product.brand }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground leading-snug line-clamp-2 flex-1", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: product.rating }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-cricket-muted", children: [
              "(",
              product.reviewCount,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-base font-bold text-foreground", children: [
              "₹",
              product.price.toLocaleString("en-IN")
            ] }),
            product.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-cricket-muted line-through", children: [
              "₹",
              product.originalPrice.toLocaleString("en-IN")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleAddToCart,
              className: "w-full bg-foreground text-background hover:bg-cricket-green transition-colors text-xs font-bold tracking-wide h-9 mt-1",
              "data-ocid": `product.secondary_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 14, className: "mr-1.5" }),
                "ADD TO CART"
              ]
            }
          )
        ] })
      ] })
    }
  );
}
export {
  ProductCard as P,
  Star as S,
  StarRating as a
};
