import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/import-export", label: "Import / Export" },
  { to: "/locations", label: "Locations" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blog", label: "Insights" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [loc.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500 ${
        scrolled ? "border-b border-[#1F2C4E]/60 bg-[#0A1128]/85 backdrop-blur-xl py-3" : "border-b border-transparent py-5"
      }`}
      data-testid="navbar"
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 md:px-10">
        <Link to="/" className="group flex items-baseline gap-2" data-testid="logo-link">
          <span className="font-display text-2xl font-extrabold tracking-tight text-[#F8F9FA]">
            CA<span className="text-[#C5A059]">.</span>Ventures
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `link-underline font-body text-sm tracking-wide transition-colors duration-300 ${
                  isActive ? "text-[#C5A059]" : "text-[#A0AABF] hover:text-white"
                }`
              }
              data-testid={`nav-${l.label.toLowerCase().replace(/[^a-z]/g, "")}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/quote"
            className="hidden rounded-sm bg-[#C5A059] px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-[#0A1128] transition-colors duration-300 hover:bg-[#D4AF37] sm:inline-block active:scale-[0.97]"
            data-testid="nav-quote-btn"
          >
            Get a Quote
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="text-white lg:hidden"
            aria-label="Toggle menu"
            data-testid="menu-toggle"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#1F2C4E] bg-[#0A1128] lg:hidden"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col gap-1 px-5 py-6">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className="font-display py-3 text-lg text-[#F8F9FA]"
                >
                  {l.label}
                </NavLink>
              ))}
              <Link
                to="/quote"
                className="mt-4 rounded-sm bg-[#C5A059] px-5 py-3 text-center font-display font-bold uppercase tracking-wider text-[#0A1128]"
              >
                Get a Quote
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
