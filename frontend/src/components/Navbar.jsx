import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SocialLinks from "./SocialLinks";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/partners", label: "Partners" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [loc.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-400 ${
        scrolled ? "bg-white/90 py-3 shadow-[0_1px_0_0_#E4E9F2] backdrop-blur-lg" : "bg-transparent py-5"
      }`}
      data-testid="navbar"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Link to="/" className="flex items-center" data-testid="logo-link">
          <img src="/logo.png" alt="CA Global Ventures" className="h-10 w-auto md:h-12" />
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `link-underline font-body text-sm font-medium transition-colors duration-300 ${
                  isActive ? "text-[#1D4ED8]" : "text-[#5B6B84] hover:text-[#0A2540]"
                }`
              }
              data-testid={`nav-${l.label.toLowerCase()}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <SocialLinks variant="light" className="hidden lg:flex" />
          <Link
            to="/contact"
            className="hidden rounded-full bg-[#1D4ED8] px-5 py-2.5 font-display text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#1E40AF] active:scale-[0.97] sm:inline-block"
            data-testid="nav-contact-btn"
          >
            Contact Us
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="text-[#0A2540] md:hidden"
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
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E4E9F2] bg-white md:hidden"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col gap-1 px-5 py-5">
              {LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.to === "/"} className="font-display py-3 text-lg font-medium text-[#0A2540]">
                  {l.label}
                </NavLink>
              ))}
              <Link to="/contact" className="mt-3 rounded-full bg-[#1D4ED8] px-5 py-3 text-center font-display font-semibold text-white">
                Contact Us
              </Link>
              <SocialLinks variant="light" className="mt-4" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
