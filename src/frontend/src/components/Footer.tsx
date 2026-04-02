import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const socialLinks = [
  { Icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { Icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  { Icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { Icon: Youtube, label: "YouTube", href: "https://youtube.com" },
  { Icon: SiWhatsapp, label: "WhatsApp", href: "https://whatsapp.com" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-cricket-header text-white">
      {/* Trust Badges */}
      <div className="border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 py-10">
          <h2 className="text-center text-lg font-display font-bold uppercase tracking-widest text-white mb-8">
            WHY <span className="text-cricket-green">CRICKETHERO</span>?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                icon: "🏆",
                title: "Quality Gear",
                desc: "Only authentic, tested equipment from top brands",
              },
              {
                icon: "🚀",
                title: "Fast Shipping",
                desc: "Pan-India delivery in 2-5 business days",
              },
              {
                icon: "🌍",
                title: "Global Brands",
                desc: "MRF, Kookaburra, SG, GM and more",
              },
              {
                icon: "↩️",
                title: "Easy Returns",
                desc: "30-day hassle-free return policy",
              },
            ].map((badge) => (
              <div key={badge.title} className="text-center">
                <div className="text-4xl mb-3">{badge.icon}</div>
                <h3 className="font-bold text-sm uppercase tracking-wide mb-1">
                  {badge.title}
                </h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  {badge.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Links + Newsletter */}
      <div className="max-w-[1200px] mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-display font-black mb-3">
              <span className="text-white">CRICKET</span>
              <span className="text-cricket-green">HERO</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Your one-stop destination for premium cricket equipment. Play with
              confidence, play with CricketHero.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-cricket-green transition-colors"
                  aria-label={label}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "All Products", href: "/products" },
                { label: "New Arrivals", href: "/products" },
                { label: "Best Sellers", href: "/products" },
                { label: "Sale", href: "/products" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/60 text-sm hover:text-cricket-green transition-colors"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-4">
              Categories
            </h4>
            <ul className="space-y-2">
              {[
                "Bats",
                "Balls",
                "Gloves",
                "Pads",
                "Helmets",
                "Kits",
                "Accessories",
              ].map((cat) => (
                <li key={cat}>
                  <Link
                    to="/products"
                    className="text-white/60 text-sm hover:text-cricket-green transition-colors"
                    data-ocid="footer.link"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-4">
              Newsletter
            </h4>
            <p className="text-white/60 text-sm mb-4">
              Get the latest offers, new arrivals, and cricket news delivered to
              your inbox.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formEl = e.target as HTMLFormElement;
                const email = (
                  formEl.elements.namedItem("email") as HTMLInputElement
                ).value;
                if (email) {
                  formEl.reset();
                  import("sonner").then(({ toast }) =>
                    toast.success("Subscribed!"),
                  );
                }
              }}
              className="flex flex-col gap-2"
            >
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-cricket-green"
                required
              />
              <button
                type="submit"
                className="bg-cricket-green hover:bg-cricket-green-hover text-white rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
                data-ocid="footer.submit_button"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/40 text-xs">
            © {currentYear} CricketHero. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cricket-green hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
