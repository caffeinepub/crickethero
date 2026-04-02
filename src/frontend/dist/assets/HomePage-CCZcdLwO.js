import { c as createLucideIcon, j as jsxRuntimeExports, L as Link } from "./index-D-wXii3x.js";
import { B as Button } from "./button-DGZrV6Ck.js";
import { P as ProductCard } from "./ProductCard-g3ZxPweF.js";
import { C as CATEGORIES, a as CATEGORY_ICONS, P as PRODUCTS } from "./products-B9x6pOsQ.js";
import { m as motion } from "./proxy-BnB-yIdL.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-cricket-off-white py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[1200px] mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6 },
          className: "relative rounded-2xl overflow-hidden min-h-[380px] lg:min-h-[460px] flex items-center",
          "data-ocid": "home.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "/assets/generated/cricket-hero-banner.dim_1200x600.jpg",
                alt: "CricketHero",
                className: "absolute inset-0 w-full h-full object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 p-8 lg:p-12", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0, x: -20 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: 0.2, duration: 0.5 },
                  className: "text-cricket-green text-xs font-bold uppercase tracking-[3px] mb-3",
                  children: "Premium Cricket Equipment"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.h1,
                {
                  initial: { opacity: 0, x: -20 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: 0.35, duration: 0.5 },
                  className: "text-4xl lg:text-5xl xl:text-6xl font-display font-black text-white uppercase leading-none mb-4",
                  children: [
                    "UNLEASH YOUR",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "POWER." })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0, x: -20 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: 0.5, duration: 0.5 },
                  className: "text-white/80 text-sm lg:text-base max-w-sm mb-6",
                  children: "Professional cricket gear trusted by champions. Shop the latest equipment from the world's top brands."
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.65, duration: 0.5 },
                  className: "flex flex-wrap gap-3",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        className: "bg-cricket-green hover:bg-cricket-green-hover text-white font-bold rounded-lg px-6 h-10 text-sm",
                        "data-ocid": "home.primary_button",
                        children: [
                          "SHOP NOW ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16, className: "ml-2" })
                        ]
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "outline",
                        className: "border-white text-white hover:bg-white hover:text-black font-bold rounded-lg px-6 h-10 text-sm bg-transparent",
                        "data-ocid": "home.secondary_button",
                        children: "VIEW CATALOG"
                      }
                    ) })
                  ]
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.2, duration: 0.5 },
            className: "bg-card rounded-2xl border border-cricket-border p-5 shadow-card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-display font-bold uppercase tracking-wider", children: "Categories" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/products",
                    className: "text-cricket-green text-xs font-semibold flex items-center gap-1 hover:underline",
                    "data-ocid": "home.link",
                    children: [
                      "View All ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: CATEGORIES.slice(0, 4).map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/products",
                  search: { category: cat },
                  "data-ocid": "home.link",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-cricket-off-white rounded-xl p-2 text-center hover:bg-cricket-green-light hover:border-cricket-green border border-transparent transition-all group", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl mb-1", children: CATEGORY_ICONS[cat] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-foreground leading-tight", children: cat })
                  ] })
                },
                cat
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 mt-2", children: CATEGORIES.slice(4).map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/products",
                  search: { category: cat },
                  "data-ocid": "home.link",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-cricket-off-white rounded-xl p-2 text-center hover:bg-cricket-green-light hover:border-cricket-green border border-transparent transition-all", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl mb-1", children: CATEGORY_ICONS[cat] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-foreground leading-tight", children: cat })
                  ] })
                },
                cat
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.35, duration: 0.5 },
            className: "relative bg-cricket-green rounded-2xl p-5 overflow-hidden flex-1 min-h-[140px] flex flex-col justify-between",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-xs font-semibold uppercase tracking-widest mb-1", children: "Limited Offer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-white text-xl font-display font-black uppercase", children: "UP TO 30% OFF" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-xs mt-1 mb-3", children: "On selected bats & kits" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", "data-ocid": "home.link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "bg-white text-cricket-green text-xs font-bold px-4 py-2 rounded-lg hover:bg-white/90 transition-colors",
                    children: "Grab the Deal"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-4 bottom-0 text-6xl opacity-20", children: "🏏" })
            ]
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12", "data-ocid": "categories.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-display font-bold uppercase tracking-wider", children: [
          "Shop by ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "Category" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/products",
            className: "text-cricket-green text-sm font-semibold flex items-center gap-1 hover:underline",
            "data-ocid": "categories.link",
            children: [
              "All Products ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 sm:grid-cols-7 gap-3", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/products",
          search: { category: cat },
          "data-ocid": "categories.link",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              whileHover: { y: -4 },
              className: "bg-card border border-cricket-border rounded-2xl p-4 text-center shadow-card hover:shadow-card-hover hover:border-cricket-green transition-all",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-2", children: CATEGORY_ICONS[cat] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-foreground uppercase tracking-wide", children: cat })
              ]
            }
          )
        },
        cat
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-12 bg-cricket-off-white",
        "data-ocid": "bestsellers.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-display font-bold uppercase tracking-wider", children: [
              "Best ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "Sellers" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/products",
                className: "text-cricket-green text-sm font-semibold flex items-center gap-1 hover:underline",
                "data-ocid": "bestsellers.link",
                children: [
                  "View All ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: featuredProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1, duration: 0.4 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i + 1 })
            },
            product.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[1200px] mx-auto px-4", "data-ocid": "offer.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-cricket-header rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-cricket-green text-xs font-bold uppercase tracking-widest mb-2", children: "Special Offer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-white text-2xl md:text-3xl font-display font-black uppercase", children: [
          "USE CODE ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "CRICKET10" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm mt-2", children: "Get 10% off on your first order. No minimum purchase required!" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          className: "bg-cricket-green hover:bg-cricket-green-hover text-white font-bold px-8 h-11",
          "data-ocid": "offer.primary_button",
          children: "SHOP NOW"
        }
      ) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12", "data-ocid": "arrivals.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-display font-bold uppercase tracking-wider", children: [
          "Latest ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "Arrivals" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/products",
            className: "text-cricket-green text-sm font-semibold flex items-center gap-1 hover:underline",
            "data-ocid": "arrivals.link",
            children: [
              "View All ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: newArrivals.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1, duration: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i + 1 })
        },
        product.id
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 bg-cricket-off-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[1200px] mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-cricket-green text-xs font-bold uppercase tracking-[3px] mb-3", children: "Pro Equipment" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-3xl font-display font-black uppercase leading-tight mb-4", children: [
          "GEAR UP LIKE A",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "PROFESSIONAL" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed mb-6", children: "From MRF to Kookaburra, we stock only the finest cricket equipment trusted by international players. Every product is quality-checked and authentic." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4 mb-6", children: [
          { label: "500+", sub: "Products" },
          { label: "50K+", sub: "Happy Customers" },
          { label: "100+", sub: "Brands" },
          { label: "10+", sub: "Years of Trust" }
        ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-cricket-border rounded-xl p-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-display font-black text-cricket-green", children: stat.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground font-semibold", children: stat.sub })
            ]
          },
          stat.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            className: "border-cricket-green text-cricket-green hover:bg-cricket-green hover:text-white",
            "data-ocid": "about.link",
            children: [
              "Our Story ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14, className: "ml-2" })
            ]
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl overflow-hidden shadow-card-hover", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: "/assets/generated/cricket-equipment-collection.dim_800x500.jpg",
          alt: "Cricket Equipment Collection",
          className: "w-full h-full object-cover"
        }
      ) })
    ] }) }) })
  ] });
}
export {
  HomePage as default
};
