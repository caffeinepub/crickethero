import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { Suspense, lazy, useEffect, useState } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { AppProvider } from "./context/AppContext";

const HomePage = lazy(() => import("./pages/HomePage"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const WishlistPage = lazy(() => import("./pages/WishlistPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));

function LoadingFallback() {
  return (
    <div className="min-h-[400px] flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-cricket-green border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-cricket-green text-white flex items-center justify-center shadow-lg hover:bg-cricket-green-hover transition-colors"
      aria-label="Back to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}

function Layout() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<LoadingFallback />}>
        <Outlet />
      </Suspense>
      <Footer />
      <BackToTop />
    </>
  );
}

// Routes
const rootRoute = createRootRoute({
  component: () => (
    <AppProvider>
      <Outlet />
      <Toaster richColors position="top-right" />
    </AppProvider>
  ),
});

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: Layout,
});

const homeRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <HomePage />
    </Suspense>
  ),
});

const productsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/products",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <ProductsPage />
    </Suspense>
  ),
});

const productDetailRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/products/$id",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <ProductDetailPage />
    </Suspense>
  ),
});

const cartRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/cart",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <CartPage />
    </Suspense>
  ),
});

const checkoutRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/checkout",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <CheckoutPage />
    </Suspense>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <LoginPage />
    </Suspense>
  ),
});

const aboutRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/about",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <AboutPage />
    </Suspense>
  ),
});

const contactRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/contact",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <ContactPage />
    </Suspense>
  ),
});

const wishlistRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/wishlist",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <WishlistPage />
    </Suspense>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <AdminPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  layoutRoute.addChildren([
    homeRoute,
    productsRoute,
    productDetailRoute,
    cartRoute,
    checkoutRoute,
    loginRoute,
    aboutRoute,
    contactRoute,
    wishlistRoute,
    adminRoute,
  ]),
]);

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
