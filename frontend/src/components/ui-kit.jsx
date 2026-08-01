import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const Kicker = ({ children, className = "" }) => (
  <span className={`inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.22em] text-[#1D4ED8] ${className}`}>
    <span className="h-px w-7 bg-[#1D4ED8]" />
    {children}
  </span>
);

export const PageHero = ({ kicker, title, subtitle }) => (
  <section className="relative border-b border-[#E4E9F2] bg-[#F5F8FC] pt-32" data-testid="page-hero">
    <div className="mx-auto w-full max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
      <Kicker>{kicker}</Kicker>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="font-display mt-5 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-[#0A2540] sm:text-5xl lg:text-6xl"
      >
        {title}
      </motion.h1>
      {subtitle && <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5B6B84] md:text-lg">{subtitle}</p>}
    </div>
  </section>
);

export const PrimaryButton = ({ to, children, className = "", ...props }) => (
  <Link
    to={to}
    className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-7 py-3.5 font-display text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(29,78,216,0.6)] transition-colors duration-300 hover:bg-[#1E40AF] active:scale-[0.98] ${className}`}
    {...props}
  >
    {children}
  </Link>
);

export const SecondaryButton = ({ to, children, className = "", ...props }) => (
  <Link
    to={to}
    className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#0A2540]/20 bg-white px-7 py-3.5 font-display text-sm font-semibold text-[#0A2540] transition-colors duration-300 hover:border-[#1D4ED8] hover:text-[#1D4ED8] active:scale-[0.98] ${className}`}
    {...props}
  >
    {children}
  </Link>
);
