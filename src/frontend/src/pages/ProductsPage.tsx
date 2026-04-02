import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { useSearch } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import {
  BRANDS,
  type Brand,
  CATEGORIES,
  type Category,
  PRODUCTS,
} from "../data/products";

export default function ProductsPage() {
  const searchParams = useSearch({ strict: false }) as Record<string, string>;
  const initialCategory = searchParams.category as Category | undefined;
  const initialQuery = searchParams.q || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>(
    initialCategory ? [initialCategory] : [],
  );
  const [selectedBrands, setSelectedBrands] = useState<Brand[]>([]);
  const [priceRange, setPriceRange] = useState([0, 25000]);
  const [sortBy, setSortBy] = useState("featured");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading] = useState(false);

  const toggleCategory = (cat: Category) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };

  const toggleBrand = (brand: Brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  };

  const filteredProducts = useMemo(() => {
    let products = PRODUCTS.filter((p) => {
      const matchQuery =
        !query ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase());
      const matchCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(p.category);
      const matchBrand =
        selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchQuery && matchCategory && matchBrand && matchPrice;
    });

    switch (sortBy) {
      case "price-asc":
        products = [...products].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        products = [...products].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        products = [...products].sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        products = [...products]
          .filter((p) => p.isNew)
          .concat([...products].filter((p) => !p.isNew));
        break;
      default:
        products = [...products].sort(
          (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
        );
    }
    return products;
  }, [query, selectedCategories, selectedBrands, priceRange, sortBy]);

  const clearFilters = () => {
    setQuery("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange([0, 25000]);
    setSortBy("featured");
  };

  const activeFilterCount =
    selectedCategories.length + selectedBrands.length + (query ? 1 : 0);

  const Sidebar = () => (
    <aside className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-3">
          Categories
        </h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <div key={cat} className="flex items-center gap-2">
              <Checkbox
                id={`cat-${cat}`}
                checked={selectedCategories.includes(cat)}
                onCheckedChange={() => toggleCategory(cat)}
                data-ocid="products.checkbox"
              />
              <Label htmlFor={`cat-${cat}`} className="text-sm cursor-pointer">
                {cat}
              </Label>
              <span className="ml-auto text-xs text-muted-foreground">
                ({PRODUCTS.filter((p) => p.category === cat).length})
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-3">
          Price Range
        </h3>
        <Slider
          min={0}
          max={25000}
          step={500}
          value={priceRange}
          onValueChange={setPriceRange}
          className="mb-2"
          data-ocid="products.toggle"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>₹{priceRange[0].toLocaleString("en-IN")}</span>
          <span>₹{priceRange[1].toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-3">
          Brands
        </h3>
        <div className="space-y-2">
          {BRANDS.map((brand) => (
            <div key={brand} className="flex items-center gap-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => toggleBrand(brand)}
                data-ocid="products.checkbox"
              />
              <Label
                htmlFor={`brand-${brand}`}
                className="text-sm cursor-pointer"
              >
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear */}
      {activeFilterCount > 0 && (
        <Button
          variant="outline"
          className="w-full text-xs border-cricket-green text-cricket-green hover:bg-cricket-green hover:text-white"
          onClick={clearFilters}
          data-ocid="products.secondary_button"
        >
          Clear All Filters
        </Button>
      )}
    </aside>
  );

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-display font-bold uppercase tracking-wider mb-1">
            All <span className="text-cricket-green">Products</span>
          </h1>
          <p className="text-muted-foreground text-sm">
            Showing {filteredProducts.length} products
          </p>
        </div>

        {/* Search + Sort Bar */}
        <div className="flex gap-3 mb-6" data-ocid="products.section">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={16}
            />
            <Input
              placeholder="Search products, brands, categories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
              data-ocid="products.search_input"
            />
          </div>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40 md:w-48" data-ocid="products.select">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="rating">Top Rated</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            className="lg:hidden flex items-center gap-2"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            data-ocid="products.toggle"
          >
            <SlidersHorizontal size={16} />
            Filters
            {activeFilterCount > 0 && (
              <Badge className="bg-cricket-green text-white text-[10px] h-4 px-1 ml-1">
                {activeFilterCount}
              </Badge>
            )}
          </Button>
        </div>

        {/* Active Filters */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedCategories.map((cat) => (
              <Badge
                key={cat}
                variant="outline"
                className="gap-1 cursor-pointer border-cricket-green text-cricket-green"
                onClick={() => toggleCategory(cat)}
              >
                {cat} <X size={12} />
              </Badge>
            ))}
            {selectedBrands.map((brand) => (
              <Badge
                key={brand}
                variant="outline"
                className="gap-1 cursor-pointer border-cricket-green text-cricket-green"
                onClick={() => toggleBrand(brand)}
              >
                {brand} <X size={12} />
              </Badge>
            ))}
          </div>
        )}

        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-56 flex-shrink-0">
            <div className="bg-card border border-cricket-border rounded-xl p-5 sticky top-24">
              <Sidebar />
            </div>
          </div>

          {/* Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-40 lg:hidden">
              <button
                type="button"
                className="absolute inset-0 bg-black/50 border-0 cursor-default"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close filters"
              />
              <div className="absolute left-0 top-0 h-full w-72 bg-card p-6 overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold">Filters</h2>
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    data-ocid="products.close_button"
                  >
                    <X size={20} />
                  </button>
                </div>
                <Sidebar />
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            {loading ? (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                data-ocid="products.loading_state"
              >
                {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
                  <Skeleton key={k} className="h-80 rounded-xl" />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div
                className="text-center py-16"
                data-ocid="products.empty_state"
              >
                <div className="text-6xl mb-4">🏏</div>
                <h3 className="font-bold text-lg mb-2">No products found</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Try adjusting your search or filters
                </p>
                <Button
                  onClick={clearFilters}
                  className="bg-cricket-green text-white"
                  data-ocid="products.primary_button"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: Math.min(i * 0.05, 0.4),
                      duration: 0.3,
                    }}
                  >
                    <ProductCard product={product} index={i + 1} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
