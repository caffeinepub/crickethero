import { E as useWishlist, B as useCart, j as jsxRuntimeExports, L as Link, H as ShoppingCart, K as ue } from "./index-D-wXii3x.js";
import { B as Button } from "./button-DGZrV6Ck.js";
import { a as StarRating } from "./ProductCard-g3ZxPweF.js";
import { P as PRODUCTS } from "./products-B9x6pOsQ.js";
import { m as motion } from "./proxy-BnB-yIdL.js";
import { T as Trash2 } from "./trash-2-BKMJb52R.js";
function WishlistPage() {
  const { wishlistIds, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "min-h-screen bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-display font-bold uppercase tracking-wider mb-6", children: [
      "My ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "Wishlist" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-base font-normal ml-3", children: [
        "(",
        wishlistProducts.length,
        " items)"
      ] })
    ] }),
    wishlistProducts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20", "data-ocid": "wishlist.empty_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-8xl mb-4", children: "♥️" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold mb-2", children: "Your wishlist is empty" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Browse our collection and add your favourite products!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          className: "bg-cricket-green text-white hover:bg-cricket-green-hover font-bold px-8",
          "data-ocid": "wishlist.primary_button",
          children: "Browse Products"
        }
      ) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5", children: wishlistProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.9 },
        transition: { delay: i * 0.05 },
        className: "bg-card border border-cricket-border rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow",
        "data-ocid": `wishlist.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products/$id", params: { id: String(product.id) }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.image,
              alt: product.name,
              className: "w-full h-48 object-cover bg-cricket-off-white"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground mb-1", children: product.brand }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products/$id", params: { id: String(product.id) }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold line-clamp-2 hover:text-cricket-green mb-2", children: product.name }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: product.rating }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                "(",
                product.reviewCount,
                ")"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-base", children: [
                "₹",
                product.price.toLocaleString("en-IN")
              ] }),
              product.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground line-through", children: [
                "₹",
                product.originalPrice.toLocaleString("en-IN")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: () => {
                    addToCart(product);
                    ue.success("Added to cart!");
                  },
                  className: "flex-1 bg-foreground text-background hover:bg-cricket-green text-xs font-bold h-9",
                  "data-ocid": `wishlist.secondary_button.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 14, className: "mr-1.5" }),
                    "Add to Cart"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  onClick: () => {
                    toggleWishlist(product.id);
                    ue.success("Removed from wishlist");
                  },
                  className: "px-3 h-9 border-cricket-red text-cricket-red hover:bg-cricket-red hover:text-white",
                  "data-ocid": `wishlist.delete_button.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                }
              )
            ] })
          ] })
        ]
      },
      product.id
    )) })
  ] }) });
}
export {
  WishlistPage as default
};
