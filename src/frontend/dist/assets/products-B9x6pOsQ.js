import { j as jsxRuntimeExports, U as Slot, g as cn } from "./index-D-wXii3x.js";
import { c as cva } from "./button-DGZrV6Ck.js";
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "badge",
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}
const CATEGORIES = [
  "Bats",
  "Balls",
  "Gloves",
  "Pads",
  "Helmets",
  "Kits",
  "Accessories"
];
const BRANDS = [
  "MRF",
  "SG",
  "Kookaburra",
  "SS",
  "Gray-Nicolls",
  "GM"
];
const CATEGORY_ICONS = {
  Bats: "🏏",
  Balls: "🔴",
  Gloves: "🧤",
  Pads: "🦺",
  Helmets: "⛑️",
  Kits: "🎒",
  Accessories: "⚡"
};
const PRODUCTS = [
  {
    id: 1,
    name: "MRF Virat Kohli Edition English Willow Bat",
    category: "Bats",
    brand: "MRF",
    price: 8999,
    originalPrice: 11999,
    rating: 4.8,
    reviewCount: 342,
    stock: 15,
    description: "The MRF Virat Kohli Edition bat is crafted from Grade 1 English Willow, offering exceptional balance and power. Designed for professional and semi-professional players who demand the best from their equipment. The bat features a concave back profile for extra power and a traditional toe design.",
    specifications: {
      "Willow Type": "Grade 1 English Willow",
      Weight: "1180-1220g",
      Handle: "Round Handle - Cane",
      Profile: "Full Profile",
      "Edge Thickness": "42mm",
      "Spine Height": "72mm",
      Grip: "Octopus Grip"
    },
    featured: true,
    isNew: false,
    image: "/assets/generated/cricket-bat-product.dim_400x400.jpg"
  },
  {
    id: 2,
    name: "SG HP X10 English Willow Cricket Bat",
    category: "Bats",
    brand: "SG",
    price: 6499,
    originalPrice: 7999,
    rating: 4.6,
    reviewCount: 218,
    stock: 22,
    description: "The SG HP X10 is a top-tier English willow bat featuring a massive sweet spot and thick edges. Ideal for players who like to play aggressive strokes, this bat combines power with precise control.",
    specifications: {
      "Willow Type": "Grade 2 English Willow",
      Weight: "1150-1200g",
      Handle: "Oval Handle",
      Profile: "Standard",
      "Edge Thickness": "38mm"
    },
    featured: true,
    isNew: false,
    image: "/assets/generated/cricket-bat-product.dim_400x400.jpg"
  },
  {
    id: 3,
    name: "Kookaburra Kahuna Pro Cricket Bat",
    category: "Bats",
    brand: "Kookaburra",
    price: 12999,
    rating: 4.9,
    reviewCount: 156,
    stock: 8,
    description: "The Kookaburra Kahuna Pro is the bat of choice for international cricketers. Crafted from the finest Grade 1 English willow, it offers unmatched power and precision. The traditional curved toe and oval handle provide a classic feel.",
    specifications: {
      "Willow Type": "Grade 1 English Willow",
      Weight: "1200-1250g",
      Handle: "Oval Handle - Sarawak Cane",
      Profile: "Full",
      "Edge Thickness": "40mm",
      "Spine Height": "70mm"
    },
    featured: false,
    isNew: true,
    image: "/assets/generated/cricket-bat-product.dim_400x400.jpg"
  },
  {
    id: 4,
    name: "SG Tournament Red Leather Cricket Ball",
    category: "Balls",
    brand: "SG",
    price: 899,
    originalPrice: 1099,
    rating: 4.7,
    reviewCount: 489,
    stock: 100,
    description: "The SG Tournament ball is the official match ball used in domestic cricket. Made from the finest quality leather with a prominent seam, it swings beautifully and offers consistent bounce on all surfaces.",
    specifications: {
      Type: "Four-piece",
      Color: "Red",
      Material: "Premium leather",
      Weight: "155.9-163g",
      Circumference: "22.4-22.9cm",
      "Seam Stitching": "6-row"
    },
    featured: true,
    isNew: false,
    image: "/assets/generated/cricket-ball-product.dim_400x400.jpg"
  },
  {
    id: 5,
    name: "Kookaburra Turf White Ball (Pack of 6)",
    category: "Balls",
    brand: "Kookaburra",
    price: 3299,
    originalPrice: 3999,
    rating: 4.5,
    reviewCount: 167,
    stock: 50,
    description: "The Kookaburra Turf is the official ball for limited-overs cricket worldwide. The pack of 6 is ideal for teams and clubs. These balls feature an alum-tanned hide cover for increased durability.",
    specifications: {
      Type: "Two-piece",
      Color: "White",
      Material: "Alum-tanned hide",
      Weight: "155.9-163g",
      "Pack Size": "6 balls"
    },
    featured: false,
    isNew: false,
    image: "/assets/generated/cricket-ball-product.dim_400x400.jpg"
  },
  {
    id: 6,
    name: "SG Optipro Batting Gloves",
    category: "Gloves",
    brand: "SG",
    price: 1299,
    originalPrice: 1699,
    rating: 4.6,
    reviewCount: 201,
    stock: 35,
    description: "The SG Optipro batting gloves offer superior protection with their multi-density foam cushioning. The anatomically designed palm provides excellent grip on the bat handle while ensuring maximum comfort during long innings.",
    specifications: {
      Material: "Premium leather palm",
      Padding: "Multi-density foam",
      Fingers: "Premium floating roll fingers",
      Sizes: "Small, Medium, Large, X-Large",
      "Wrist Closure": "Velcro"
    },
    featured: true,
    isNew: false,
    image: "/assets/generated/cricket-gloves-product.dim_400x400.jpg"
  },
  {
    id: 7,
    name: "Gray-Nicolls Legend Cricket Batting Gloves",
    category: "Gloves",
    brand: "Gray-Nicolls",
    price: 2499,
    rating: 4.8,
    reviewCount: 98,
    stock: 18,
    description: "The Gray-Nicolls Legend gloves are designed for the serious cricketer. They feature the Pro Komodo finger protection system and a specially tanned leather palm for superb grip.",
    specifications: {
      Material: "Cabretta leather palm",
      Finger: "Pro Komodo protection",
      Wrist: "Extended wrist guard",
      Available: "Right-hand, Left-hand"
    },
    featured: false,
    isNew: true,
    image: "/assets/generated/cricket-gloves-product.dim_400x400.jpg"
  },
  {
    id: 8,
    name: "GM Original Cricket Batting Pads",
    category: "Pads",
    brand: "GM",
    price: 2199,
    originalPrice: 2799,
    rating: 4.5,
    reviewCount: 134,
    stock: 20,
    description: "The GM Original batting pads provide excellent protection with their innovative design. The contoured facing and low center of gravity allow for free movement while providing exceptional impact protection.",
    specifications: {
      Material: "Cane rod construction",
      Facing: "PVC",
      Interior: "High-density foam",
      "Knee Roll": "Asymmetric",
      "Ankle Guard": "Reinforced"
    },
    featured: true,
    isNew: false,
    image: "/assets/generated/cricket-equipment-collection.dim_800x500.jpg"
  },
  {
    id: 9,
    name: "SS Sunridges Batting Pads",
    category: "Pads",
    brand: "SS",
    price: 1599,
    originalPrice: 1999,
    rating: 4.3,
    reviewCount: 87,
    stock: 28,
    description: "The SS Sunridges batting pads are perfect for club and school cricketers. They offer reliable protection at an affordable price, with durable PVC facing and multi-density foam interior.",
    specifications: {
      Material: "PVC facing",
      Interior: "Multi-density foam",
      Knee: "Three-piece knee roll",
      Sizes: "Boys, Youth, Men"
    },
    featured: false,
    isNew: false,
    image: "/assets/generated/cricket-equipment-collection.dim_800x500.jpg"
  },
  {
    id: 10,
    name: "SS Cricket Batting Helmet Pro",
    category: "Helmets",
    brand: "SS",
    price: 3499,
    originalPrice: 4299,
    rating: 4.7,
    reviewCount: 176,
    stock: 12,
    description: "The SS Pro batting helmet meets all ECB safety standards. It features an adjustable steel grill, strong ABS shell, and moisture-wicking inner padding. The ventilated design keeps you cool during intense play.",
    specifications: {
      Shell: "ABS plastic",
      Grille: "Steel",
      Padding: "Foam with moisture-wicking lining",
      Standard: "ECB approved",
      Sizes: "S, M, L, XL"
    },
    featured: true,
    isNew: false,
    image: "/assets/generated/cricket-helmet-product.dim_400x400.jpg"
  },
  {
    id: 11,
    name: "Kookaburra Pro 2000 Cricket Helmet",
    category: "Helmets",
    brand: "Kookaburra",
    price: 5999,
    rating: 4.9,
    reviewCount: 89,
    stock: 6,
    description: "The Kookaburra Pro 2000 is the helmet of choice for professional cricketers. It provides superior protection with its carbon fibre shell and titanium grille, while the ventilation system keeps you comfortable.",
    specifications: {
      Shell: "Carbon fibre composite",
      Grille: "Titanium",
      Padding: "Memory foam",
      Standard: "ECB & ICC approved",
      Weight: "790g"
    },
    featured: false,
    isNew: true,
    image: "/assets/generated/cricket-helmet-product.dim_400x400.jpg"
  },
  {
    id: 12,
    name: "SG Club Complete Cricket Kit",
    category: "Kits",
    brand: "SG",
    price: 9999,
    originalPrice: 13999,
    rating: 4.4,
    reviewCount: 223,
    stock: 10,
    description: "The SG Club Complete Kit includes everything a cricketer needs to get started. The kit bag includes a Kashmir willow bat, batting pads, batting gloves, helmet, abdominal guard, and thigh guard, all packed in a premium wheeled kit bag.",
    specifications: {
      Includes: "Bat, Pads, Gloves, Helmet, AB Guard, Thigh Guard, Kit Bag",
      "Bat Material": "Kashmir Willow",
      "Bag Type": "Wheeled trolley bag",
      "Target Player": "Intermediate"
    },
    featured: true,
    isNew: false,
    image: "/assets/generated/cricket-equipment-collection.dim_800x500.jpg"
  },
  {
    id: 13,
    name: "MRF Pro Series Complete Cricket Kit",
    category: "Kits",
    brand: "MRF",
    price: 18999,
    originalPrice: 22999,
    rating: 4.8,
    reviewCount: 67,
    stock: 5,
    description: "The MRF Pro Series Kit is designed for serious cricketers. Includes the MRF Genius bat, elite pads and gloves, carbon helmet, and a premium duffle kit bag with separate shoe compartment.",
    specifications: {
      Includes: "Bat, Pads, Gloves, Helmet, Duffle Bag",
      "Bat Material": "Grade 2 English Willow",
      "Bag Type": "Premium duffle bag",
      "Target Player": "Advanced/Semi-pro"
    },
    featured: false,
    isNew: true,
    image: "/assets/generated/cricket-equipment-collection.dim_800x500.jpg"
  },
  {
    id: 14,
    name: "GM Cricket Batting Grip (Pack of 5)",
    category: "Accessories",
    brand: "GM",
    price: 349,
    rating: 4.5,
    reviewCount: 512,
    stock: 200,
    description: "Enhance your batting grip with GM cricket bat grips. The octopus pattern provides superior grip even in wet conditions. Easy to apply, durable and available in multiple colors.",
    specifications: {
      Material: "Premium rubber",
      Pattern: "Octopus",
      "Pack Size": "5 grips",
      Color: "Multiple colors available"
    },
    featured: true,
    isNew: false,
    image: "/assets/generated/cricket-equipment-collection.dim_800x500.jpg"
  },
  {
    id: 15,
    name: "SG Cricket Kit Bag - Large Duffle",
    category: "Accessories",
    brand: "SG",
    price: 1999,
    originalPrice: 2499,
    rating: 4.3,
    reviewCount: 145,
    stock: 30,
    description: "The SG large duffle kit bag offers ample storage for all your cricket equipment. Multiple compartments, shoulder straps, and a ventilated shoe compartment make it the perfect companion for cricket practice and matches.",
    specifications: {
      Material: "800D polyester",
      Capacity: "Large",
      Compartments: "3 main + shoe pocket",
      "Carrying Options": "Shoulder straps + handles"
    },
    featured: false,
    isNew: false,
    image: "/assets/generated/cricket-equipment-collection.dim_800x500.jpg"
  },
  {
    id: 16,
    name: "SS Sunridges Thigh Guard",
    category: "Accessories",
    brand: "SS",
    price: 599,
    originalPrice: 799,
    rating: 4.2,
    reviewCount: 93,
    stock: 45,
    description: "The SS Sunridges thigh guard provides essential protection for the upper thigh. Lightweight yet robust, it straps securely in place and features high-density foam padding.",
    specifications: {
      Material: "PVC with foam padding",
      "Strap System": "Adjustable velcro",
      Sizes: "Small, Medium, Large"
    },
    featured: false,
    isNew: false,
    image: "/assets/generated/cricket-equipment-collection.dim_800x500.jpg"
  },
  {
    id: 17,
    name: "MRF Genius Grand Edition Bat",
    category: "Bats",
    brand: "MRF",
    price: 15999,
    rating: 4.9,
    reviewCount: 44,
    stock: 3,
    description: "The MRF Genius Grand Edition is the pinnacle of cricket bat craftsmanship. Made from select Grade 1 English Willow, this limited-edition bat offers unmatched power and precision for the elite cricketer.",
    specifications: {
      "Willow Type": "Select Grade 1 English Willow",
      Weight: "1180-1230g",
      Handle: "Oval Handle - Premium Cane",
      Edition: "Limited",
      "Edge Thickness": "44mm"
    },
    featured: true,
    isNew: true,
    image: "/assets/generated/cricket-bat-product.dim_400x400.jpg"
  },
  {
    id: 18,
    name: "Gray-Nicolls Vapour 950 Cricket Helmet",
    category: "Helmets",
    brand: "Gray-Nicolls",
    price: 4499,
    originalPrice: 5499,
    rating: 4.6,
    reviewCount: 62,
    stock: 9,
    description: "The Gray-Nicolls Vapour 950 combines cutting-edge design with maximum protection. The low-profile shell and redesigned peak offer improved sightlines, while the ventilated padding keeps players comfortable.",
    specifications: {
      Shell: "Low-profile ABS",
      Grille: "High-grade steel",
      Peak: "Redesigned low peak",
      Standard: "ECB approved"
    },
    featured: false,
    isNew: false,
    image: "/assets/generated/cricket-helmet-product.dim_400x400.jpg"
  },
  {
    id: 19,
    name: "Kookaburra Pro Batting Gloves",
    category: "Gloves",
    brand: "Kookaburra",
    price: 3199,
    originalPrice: 3799,
    rating: 4.7,
    reviewCount: 111,
    stock: 14,
    description: "The Kookaburra Pro batting gloves are the preferred choice of professional cricketers worldwide. Featuring a premium leather palm and multi-roll finger protection, they offer the perfect blend of feel and protection.",
    specifications: {
      Palm: "Cabretta leather",
      Fingers: "Multi-roll protection",
      Cuff: "Extended comfort cuff",
      Closure: "Adjustable velcro"
    },
    featured: false,
    isNew: true,
    image: "/assets/generated/cricket-gloves-product.dim_400x400.jpg"
  },
  {
    id: 20,
    name: "GM Mogul Cricket Batting Pads",
    category: "Pads",
    brand: "GM",
    price: 3499,
    rating: 4.8,
    reviewCount: 78,
    stock: 11,
    description: "The GM Mogul batting pads are designed for the modern cricketer. They feature a unique IXOTEC facing material for superior impact absorption, and the ergonomic design ensures maximum mobility.",
    specifications: {
      Facing: "IXOTEC",
      Interior: "High-density foam layers",
      Knee: "Contoured knee roll",
      Strap: "3 velcro straps"
    },
    featured: false,
    isNew: true,
    image: "/assets/generated/cricket-equipment-collection.dim_800x500.jpg"
  }
];
const REVIEWS = [
  {
    id: 1,
    productId: 1,
    userName: "Rahul Sharma",
    rating: 5,
    comment: "Absolutely brilliant bat! The pickup is superb and the edges are thick. Worth every penny.",
    date: "2026-02-15"
  },
  {
    id: 2,
    productId: 1,
    userName: "Amit Patel",
    rating: 5,
    comment: "Best bat I have ever used. Great power and the balance is perfect.",
    date: "2026-01-28"
  },
  {
    id: 3,
    productId: 1,
    userName: "Priya Singh",
    rating: 4,
    comment: "Very good bat but a bit heavy for me. Still, the quality is outstanding.",
    date: "2026-01-10"
  },
  {
    id: 4,
    productId: 2,
    userName: "Vikram Nair",
    rating: 5,
    comment: "Exceptional bat for the price. SG never disappoints!",
    date: "2026-02-20"
  },
  {
    id: 5,
    productId: 4,
    userName: "Suresh Kumar",
    rating: 5,
    comment: "Best cricket ball in this price range. Great swing and consistent bounce.",
    date: "2026-03-01"
  },
  {
    id: 6,
    productId: 6,
    userName: "Arjun Mehta",
    rating: 4,
    comment: "Very comfortable gloves. The protection is excellent and they fit perfectly.",
    date: "2026-02-10"
  },
  {
    id: 7,
    productId: 10,
    userName: "Deepak Verma",
    rating: 5,
    comment: "Superb helmet! Light, comfortable and very protective. Highly recommended.",
    date: "2026-03-05"
  },
  {
    id: 8,
    productId: 12,
    userName: "Nikhil Reddy",
    rating: 4,
    comment: "Great starter kit! Everything you need to begin playing cricket. Quality is good for the price.",
    date: "2026-01-18"
  }
];
export {
  Badge as B,
  CATEGORIES as C,
  PRODUCTS as P,
  REVIEWS as R,
  CATEGORY_ICONS as a,
  BRANDS as b
};
