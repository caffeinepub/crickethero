# CricketHero - Cricket Gear E-Commerce Store

## Current State
New project — no existing application files. Scaffolded Motoko actor and frontend bindings only.

## Requested Changes (Diff)

### Add
- Full e-commerce site for cricket gear with the brand name "CricketHero"
- Home page: hero banner, featured categories, best sellers, latest arrivals, promotional offers, newsletter signup
- Product listing page: grid of products with category filters (bats, balls, gloves, pads, helmets, kits, accessories), price filter, brand filter, search
- Product detail page: image gallery, price, description, specifications, customer reviews & ratings, add to cart / add to wishlist
- About Us page: brand story, team, mission
- Contact page: contact form (name, email, message), store info
- Cart page: list of cart items, quantities, subtotals, apply coupon code, proceed to checkout
- Checkout page: shipping form, order summary, payment options (card via Stripe)
- Login/Signup page: email/password authentication via Authorization component
- Admin panel page (for authenticated admins): manage products (add/edit/delete), view orders, manage users
- Wishlist functionality (toggle, persist per user)
- Search with real-time filtering
- Discount/coupon code system
- Product reviews and ratings (submit & display)
- Mobile responsive navigation with hamburger menu

### Modify
- Nothing existing to modify.

### Remove
- Nothing to remove.

## Implementation Plan

### Backend (Motoko)
- Product type: id, name, category, brand, price, description, images (blob-storage URLs), stock, specifications, featured flag
- Review type: productId, userId, rating, comment, timestamp
- Order type: id, userId, items, total, couponUsed, discountAmount, status, shippingAddress, timestamp
- Cart: per-user cart stored in backend (or frontend-only via localStorage for simplicity)
- Wishlist: per-user wishlist stored as array of product IDs
- Coupon type: code, discountPercent, minOrder, expiry, active
- Admin functions: addProduct, updateProduct, deleteProduct, updateOrderStatus, getOrders, getUsers
- Public functions: getProducts, getProductById, getProductsByCategory, searchProducts, submitReview, getReviews, validateCoupon, placeOrder, getUserOrders, getWishlist, toggleWishlist
- Authorization component for login/signup/roles (admin vs user)
- Stripe component for payment
- Blob-storage component for product images

### Frontend (React/TypeScript)
- Routing: Home, /products, /products/:id, /about, /contact, /cart, /checkout, /login, /admin
- Global state: cart items, wishlist, auth user
- Navigation bar: logo, nav links, search, cart badge, wishlist icon, auth button
- All pages per spec above
- Green (#1F8F3A), black (#111111), white design system
- Responsive Tailwind CSS layout
- shadcn/ui components for forms, modals, toasts
- Sample product seed data displayed in frontend (not stored in backend data models)
