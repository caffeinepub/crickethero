import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/AppContext";
import { useWishlist } from "../context/AppContext";
import { useAuth } from "../context/AppContext";

export default function Navbar() {
  const { cartCount } = useCart();
  const { wishlistIds } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({
        to: "/products",
        search: { q: searchQuery.trim() } as Record<string, string>,
      });
      setSearchQuery("");
    }
  };

  const navLinks = [
    { label: "SHOP", href: "/products", hasDropdown: true },
    { label: "EQUIPMENT", href: "/products?category=Bats" },
    { label: "APPAREL", href: "/products?category=Kits" },
    { label: "BRANDS", href: "/products" },
    { label: "SALE", href: "/products", sale: true },
  ];

  return (
    <header className="bg-cricket-header sticky top-0 z-50 shadow-lg">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-center gap-4 h-16 md:h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0" data-ocid="nav.link">
            <span className="text-2xl font-display font-black tracking-tight">
              <span className="text-white">CRICKET</span>
              <span className="text-cricket-green">HERO</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 ml-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`flex items-center gap-1 px-3 py-2 text-xs font-semibold tracking-widest transition-colors hover:text-cricket-green ${
                  link.sale ? "text-cricket-red" : "text-white/90"
                }`}
                data-ocid="nav.link"
              >
                {link.label}
                {link.hasDropdown && <ChevronDown size={12} />}
              </Link>
            ))}
          </nav>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-sm ml-auto items-center"
          >
            <div className="relative w-full">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <Input
                type="search"
                placeholder="Search cricket gear..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-full h-9 text-sm focus:bg-white/15 focus:border-cricket-green"
                data-ocid="nav.search_input"
              />
            </div>
          </form>

          {/* Right Icons */}
          <div className="flex items-center gap-1 ml-2">
            {/* User */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="p-2 text-white/80 hover:text-cricket-green transition-colors rounded-lg hover:bg-white/10"
                  data-ocid="nav.button"
                  aria-label="Account"
                >
                  <User size={20} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {user ? (
                  <>
                    <DropdownMenuItem
                      disabled
                      className="font-semibold text-xs text-muted-foreground"
                    >
                      {user.name}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => navigate({ to: "/wishlist" })}
                      data-ocid="nav.link"
                    >
                      My Wishlist
                    </DropdownMenuItem>
                    {user.email.includes("admin") && (
                      <DropdownMenuItem
                        onClick={() => navigate({ to: "/admin" })}
                        data-ocid="nav.link"
                      >
                        Admin Panel
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={logout} data-ocid="nav.button">
                      Logout
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem
                      onClick={() => navigate({ to: "/login" })}
                      data-ocid="nav.link"
                    >
                      Login
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => navigate({ to: "/login" })}
                      data-ocid="nav.link"
                    >
                      Sign Up
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2 text-white/80 hover:text-cricket-green transition-colors rounded-lg hover:bg-white/10"
              data-ocid="nav.link"
              aria-label="Wishlist"
            >
              <Heart size={20} />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-cricket-green text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-white/80 hover:text-cricket-green transition-colors rounded-lg hover:bg-white/10"
              data-ocid="nav.link"
              aria-label="Cart"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-cricket-green text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="lg:hidden p-2 text-white/80 hover:text-white ml-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 py-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-4 px-1">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <Input
                  type="search"
                  placeholder="Search cricket gear..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  data-ocid="nav.search_input"
                />
              </div>
            </form>
            {/* Mobile Nav Links */}
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`px-3 py-2.5 text-sm font-semibold tracking-wider rounded-lg transition-colors ${
                    link.sale
                      ? "text-cricket-red"
                      : "text-white/90 hover:text-cricket-green"
                  } hover:bg-white/10`}
                  onClick={() => setMobileOpen(false)}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/about"
                className="px-3 py-2.5 text-sm font-semibold tracking-wider rounded-lg text-white/90 hover:text-cricket-green hover:bg-white/10"
                onClick={() => setMobileOpen(false)}
                data-ocid="nav.link"
              >
                ABOUT US
              </Link>
              <Link
                to="/contact"
                className="px-3 py-2.5 text-sm font-semibold tracking-wider rounded-lg text-white/90 hover:text-cricket-green hover:bg-white/10"
                onClick={() => setMobileOpen(false)}
                data-ocid="nav.link"
              >
                CONTACT
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
