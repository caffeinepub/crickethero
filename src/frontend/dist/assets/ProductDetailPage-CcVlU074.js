import { c as createLucideIcon, z as useParams, B as useCart, E as useWishlist, G as useAuth, r as reactExports, j as jsxRuntimeExports, L as Link, H as ShoppingCart, J as Heart, K as ue } from "./index-D-wXii3x.js";
import { P as PRODUCTS, R as REVIEWS, B as Badge } from "./products-B9x6pOsQ.js";
import { B as Button } from "./button-DGZrV6Ck.js";
import { L as Label } from "./label-B4yuRXwM.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Dh6lyTkL.js";
import { T as Textarea } from "./textarea-BrgkXOmy.js";
import { S as Star, a as StarRating } from "./ProductCard-g3ZxPweF.js";
import { m as motion } from "./proxy-BnB-yIdL.js";
import { M as Minus } from "./minus-BKUqHPd6.js";
import { P as Plus } from "./plus-BBOQkle2.js";
import { P as Package } from "./package-BGBEo2bd.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode);
function ProductDetailPage() {
  const params = useParams({ strict: false });
  const productId = Number(params.id);
  const product = PRODUCTS.find((p) => p.id === productId);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { user } = useAuth();
  const [selectedImage, setSelectedImage] = reactExports.useState(0);
  const [quantity, setQuantity] = reactExports.useState(1);
  const [reviewText, setReviewText] = reactExports.useState("");
  const [reviewRating, setReviewRating] = reactExports.useState(5);
  const [localReviews, setLocalReviews] = reactExports.useState(
    () => REVIEWS.filter((r) => r.productId === productId)
  );
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col items-center justify-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-6xl", children: "🏏" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold", children: "Product not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bg-cricket-green text-white", children: "Browse Products" }) })
    ] });
  }
  const images = [product.image, product.image, product.image, product.image];
  const wishlisted = isWishlisted(product.id);
  const discount = product.originalPrice ? Math.round(
    (product.originalPrice - product.price) / product.originalPrice * 100
  ) : 0;
  const handleAddToCart = () => {
    addToCart(product, quantity);
    ue.success(`${product.name} added to cart!`);
  };
  const handleWishlist = () => {
    toggleWishlist(product.id);
    ue.success(wishlisted ? "Removed from wishlist" : "Added to wishlist!");
  };
  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    const newReview = {
      id: Date.now(),
      productId: product.id,
      userName: (user == null ? void 0 : user.name) || "Anonymous",
      rating: reviewRating,
      comment: reviewText,
      date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    };
    setLocalReviews((prev) => [newReview, ...prev]);
    setReviewText("");
    setReviewRating(5);
    ue.success("Review submitted!");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "min-h-screen bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-2 text-xs text-muted-foreground mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/",
          className: "hover:text-cricket-green",
          "data-ocid": "breadcrumb.link",
          children: "Home"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/products",
          className: "hover:text-cricket-green",
          "data-ocid": "breadcrumb.link",
          children: "Products"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium line-clamp-1", children: product.name })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "bg-cricket-off-white rounded-2xl overflow-hidden aspect-square border border-cricket-border",
            layout: true,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: images[selectedImage],
                alt: product.name,
                className: "w-full h-full object-cover"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: images.map((thumbImg, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSelectedImage(i),
            className: `rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? "border-cricket-green" : "border-cricket-border hover:border-cricket-green/50"}`,
            "data-ocid": `product.item.${i + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: thumbImg,
                alt: "",
                className: "w-full h-16 object-cover"
              }
            )
          },
          ["t1", "t2", "t3", "t4"][i]
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-cricket-green-light text-cricket-green border-0 text-xs font-semibold", children: product.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: product.brand }),
            product.isNew && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-cricket-green text-white text-xs", children: "NEW" }),
            discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-cricket-red text-white text-xs", children: [
              "-",
              discount,
              "% OFF"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold leading-snug", children: product.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              size: 18,
              className: s <= Math.round(product.rating) ? "text-cricket-star fill-cricket-star" : "text-gray-300"
            },
            s
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sm", children: product.rating.toFixed(1) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-sm", children: [
            "(",
            product.reviewCount,
            " reviews)"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-3xl font-display font-black", children: [
            "₹",
            product.price.toLocaleString("en-IN")
          ] }),
          product.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg text-muted-foreground line-through", children: [
            "₹",
            product.originalPrice.toLocaleString("en-IN")
          ] }),
          discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-cricket-green text-sm font-bold", children: [
            "Save ₹",
            (product.originalPrice - product.price).toLocaleString(
              "en-IN"
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-2 h-2 rounded-full ${product.stock > 10 ? "bg-cricket-green" : product.stock > 0 ? "bg-yellow-500" : "bg-red-500"}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: product.stock > 10 ? "In Stock" : product.stock > 0 ? `Only ${product.stock} left` : "Out of Stock" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-semibold", children: "Quantity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-cricket-border rounded-lg overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setQuantity((q) => Math.max(1, q - 1)),
                className: "px-3 py-2 hover:bg-muted transition-colors",
                "data-ocid": "product.toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-4 py-2 font-bold text-sm border-x border-cricket-border", children: quantity }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setQuantity((q) => Math.min(product.stock, q + 1)),
                className: "px-3 py-2 hover:bg-muted transition-colors",
                "data-ocid": "product.toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleAddToCart,
              disabled: product.stock === 0,
              className: "flex-1 bg-cricket-black text-white hover:bg-cricket-green transition-colors font-bold h-11",
              "data-ocid": "product.primary_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 18, className: "mr-2" }),
                "ADD TO CART"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: handleWishlist,
              className: `h-11 px-4 border-cricket-border ${wishlisted ? "border-cricket-red text-cricket-red" : ""}`,
              "data-ocid": "product.toggle",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Heart,
                {
                  size: 18,
                  className: wishlisted ? "fill-cricket-red text-cricket-red" : ""
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              className: "h-11 px-4 border-cricket-border",
              onClick: () => {
                navigator.clipboard.writeText(window.location.href);
                ue.success("Link copied!");
              },
              "data-ocid": "product.secondary_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 18 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 pt-2", children: [
          { icon: Package, text: "Secure Packaging" },
          { icon: Truck, text: "Fast Delivery" },
          { icon: Shield, text: "Genuine Product" }
        ].map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-cricket-off-white rounded-xl p-3 text-center border border-cricket-border",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20, className: "text-cricket-green mx-auto mb-1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold", children: text })
            ]
          },
          text
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "description", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "description", "data-ocid": "product.tab", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "specs", "data-ocid": "product.tab", children: "Specifications" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "reviews", "data-ocid": "product.tab", children: [
          "Reviews (",
          localReviews.length,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "description", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-cricket-border rounded-xl p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-relaxed text-muted-foreground", children: product.description }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "specs", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-cricket-border rounded-xl p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "w-full text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: Object.entries(product.specifications).map(
        ([key, val], i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: i % 2 === 0 ? "bg-cricket-off-white" : "",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 font-semibold w-1/3 rounded-l-lg", children: key }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 text-muted-foreground rounded-r-lg", children: val })
            ]
          },
          key
        )
      ) }) }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "reviews", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        localReviews.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-center py-8 text-muted-foreground",
            "data-ocid": "reviews.empty_state",
            children: "No reviews yet. Be the first to review!"
          }
        ) : localReviews.map((review, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.05 },
            className: "bg-card border border-cricket-border rounded-xl p-5",
            "data-ocid": `reviews.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm", children: review.userName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: review.rating }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: review.date })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: review.comment })
            ]
          },
          review.id
        )),
        user ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmitReview,
            className: "bg-card border border-cricket-border rounded-xl p-5 space-y-4",
            "data-ocid": "reviews.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-sm uppercase tracking-wider", children: "Write a Review" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-semibold mb-2 block", children: "Your Rating" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setReviewRating(s),
                    "data-ocid": `reviews.toggle.${s}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Star,
                      {
                        size: 24,
                        className: s <= reviewRating ? "text-cricket-star fill-cricket-star" : "text-gray-300"
                      }
                    )
                  },
                  s
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "review-comment",
                    className: "text-xs font-semibold mb-2 block",
                    children: "Your Review"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "review-comment",
                    placeholder: "Share your experience with this product...",
                    value: reviewText,
                    onChange: (e) => setReviewText(e.target.value),
                    rows: 3,
                    "data-ocid": "reviews.textarea"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  className: "bg-cricket-green text-white hover:bg-cricket-green-hover",
                  "data-ocid": "reviews.submit_button",
                  children: "Submit Review"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-cricket-border rounded-xl p-5 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-3", children: "Please log in to write a review" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "bg-cricket-green text-white",
              "data-ocid": "reviews.primary_button",
              children: "Login"
            }
          ) })
        ] })
      ] }) })
    ] }) })
  ] }) });
}
export {
  ProductDetailPage as default
};
