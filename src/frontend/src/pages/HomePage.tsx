import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import ProductCard from "../components/ProductCard";
import { CATEGORIES, CATEGORY_ICONS, PRODUCTS } from "../data/products";

const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero + Featured Section */}
      <section className="bg-cricket-off-white py-6">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-5">
            {/* Hero Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden min-h-[380px] lg:min-h-[460px] flex items-center"
              data-ocid="home.section"
            >
              <img
                src="/assets/generated/cricket-hero-banner.dim_1200x600.jpg"
                alt="CricketHero"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />
              <div className="relative z-10 p-8 lg:p-12">
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="text-cricket-green text-xs font-bold uppercase tracking-[3px] mb-3"
                >
                  Premium Cricket Equipment
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="text-4xl lg:text-5xl xl:text-6xl font-display font-black text-white uppercase leading-none mb-4"
                >
                  UNLEASH YOUR{" "}
                  <span className="text-cricket-green">POWER.</span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="text-white/80 text-sm lg:text-base max-w-sm mb-6"
                >
                  Professional cricket gear trusted by champions. Shop the
                  latest equipment from the world's top brands.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65, duration: 0.5 }}
                  className="flex flex-wrap gap-3"
                >
                  <Link to="/products">
                    <Button
                      className="bg-cricket-green hover:bg-cricket-green-hover text-white font-bold rounded-lg px-6 h-10 text-sm"
                      data-ocid="home.primary_button"
                    >
                      SHOP NOW <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </Link>
                  <Link to="/products">
                    <Button
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-black font-bold rounded-lg px-6 h-10 text-sm bg-transparent"
                      data-ocid="home.secondary_button"
                    >
                      VIEW CATALOG
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Column */}
            <div className="flex flex-col gap-5">
              {/* Featured Categories Mini */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="bg-card rounded-2xl border border-cricket-border p-5 shadow-card"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-display font-bold uppercase tracking-wider">
                    Categories
                  </h2>
                  <Link
                    to="/products"
                    className="text-cricket-green text-xs font-semibold flex items-center gap-1 hover:underline"
                    data-ocid="home.link"
                  >
                    View All <ChevronRight size={12} />
                  </Link>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {CATEGORIES.slice(0, 4).map((cat) => (
                    <Link
                      key={cat}
                      to="/products"
                      search={{ category: cat } as Record<string, string>}
                      data-ocid="home.link"
                    >
                      <div className="bg-cricket-off-white rounded-xl p-2 text-center hover:bg-cricket-green-light hover:border-cricket-green border border-transparent transition-all group">
                        <div className="text-2xl mb-1">
                          {CATEGORY_ICONS[cat]}
                        </div>
                        <p className="text-[10px] font-semibold text-foreground leading-tight">
                          {cat}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {CATEGORIES.slice(4).map((cat) => (
                    <Link
                      key={cat}
                      to="/products"
                      search={{ category: cat } as Record<string, string>}
                      data-ocid="home.link"
                    >
                      <div className="bg-cricket-off-white rounded-xl p-2 text-center hover:bg-cricket-green-light hover:border-cricket-green border border-transparent transition-all">
                        <div className="text-2xl mb-1">
                          {CATEGORY_ICONS[cat]}
                        </div>
                        <p className="text-[10px] font-semibold text-foreground leading-tight">
                          {cat}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>

              {/* Promo Banner */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="relative bg-cricket-green rounded-2xl p-5 overflow-hidden flex-1 min-h-[140px] flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <p className="text-white/80 text-xs font-semibold uppercase tracking-widest mb-1">
                    Limited Offer
                  </p>
                  <h3 className="text-white text-xl font-display font-black uppercase">
                    UP TO 30% OFF
                  </h3>
                  <p className="text-white/80 text-xs mt-1 mb-3">
                    On selected bats & kits
                  </p>
                  <Link to="/products" data-ocid="home.link">
                    <button
                      type="button"
                      className="bg-white text-cricket-green text-xs font-bold px-4 py-2 rounded-lg hover:bg-white/90 transition-colors"
                    >
                      Grab the Deal
                    </button>
                  </Link>
                </div>
                <div className="absolute right-4 bottom-0 text-6xl opacity-20">
                  🏏
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* All Categories */}
      <section className="py-12" data-ocid="categories.section">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display font-bold uppercase tracking-wider">
              Shop by <span className="text-cricket-green">Category</span>
            </h2>
            <Link
              to="/products"
              className="text-cricket-green text-sm font-semibold flex items-center gap-1 hover:underline"
              data-ocid="categories.link"
            >
              All Products <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to="/products"
                search={{ category: cat } as Record<string, string>}
                data-ocid="categories.link"
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-card border border-cricket-border rounded-2xl p-4 text-center shadow-card hover:shadow-card-hover hover:border-cricket-green transition-all"
                >
                  <div className="text-4xl mb-2">{CATEGORY_ICONS[cat]}</div>
                  <p className="text-xs font-bold text-foreground uppercase tracking-wide">
                    {cat}
                  </p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section
        className="py-12 bg-cricket-off-white"
        data-ocid="bestsellers.section"
      >
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display font-bold uppercase tracking-wider">
              Best <span className="text-cricket-green">Sellers</span>
            </h2>
            <Link
              to="/products"
              className="text-cricket-green text-sm font-semibold flex items-center gap-1 hover:underline"
              data-ocid="bestsellers.link"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <ProductCard product={product} index={i + 1} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="py-6">
        <div className="max-w-[1200px] mx-auto px-4" data-ocid="offer.section">
          <div className="bg-cricket-header rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-cricket-green text-xs font-bold uppercase tracking-widest mb-2">
                Special Offer
              </p>
              <h2 className="text-white text-2xl md:text-3xl font-display font-black uppercase">
                USE CODE <span className="text-cricket-green">CRICKET10</span>
              </h2>
              <p className="text-white/70 text-sm mt-2">
                Get 10% off on your first order. No minimum purchase required!
              </p>
            </div>
            <Link to="/products">
              <Button
                className="bg-cricket-green hover:bg-cricket-green-hover text-white font-bold px-8 h-11"
                data-ocid="offer.primary_button"
              >
                SHOP NOW
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Arrivals */}
      <section className="py-12" data-ocid="arrivals.section">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display font-bold uppercase tracking-wider">
              Latest <span className="text-cricket-green">Arrivals</span>
            </h2>
            <Link
              to="/products"
              className="text-cricket-green text-sm font-semibold flex items-center gap-1 hover:underline"
              data-ocid="arrivals.link"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {newArrivals.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <ProductCard product={product} index={i + 1} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Showcase */}
      <section className="py-12 bg-cricket-off-white">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-cricket-green text-xs font-bold uppercase tracking-[3px] mb-3">
                Pro Equipment
              </p>
              <h2 className="text-3xl font-display font-black uppercase leading-tight mb-4">
                GEAR UP LIKE A{" "}
                <span className="text-cricket-green">PROFESSIONAL</span>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                From MRF to Kookaburra, we stock only the finest cricket
                equipment trusted by international players. Every product is
                quality-checked and authentic.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: "500+", sub: "Products" },
                  { label: "50K+", sub: "Happy Customers" },
                  { label: "100+", sub: "Brands" },
                  { label: "10+", sub: "Years of Trust" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-card border border-cricket-border rounded-xl p-4"
                  >
                    <div className="text-2xl font-display font-black text-cricket-green">
                      {stat.label}
                    </div>
                    <div className="text-xs text-muted-foreground font-semibold">
                      {stat.sub}
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/about">
                <Button
                  variant="outline"
                  className="border-cricket-green text-cricket-green hover:bg-cricket-green hover:text-white"
                  data-ocid="about.link"
                >
                  Our Story <ArrowRight size={14} className="ml-2" />
                </Button>
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src="/assets/generated/cricket-equipment-collection.dim_800x500.jpg"
                alt="Cricket Equipment Collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
