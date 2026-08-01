import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const Kicker = ({ children, className = "" }) => (
  <span className={`inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.25em] text-[#C5A059] ${className}`}>
    <span className="h-px w-8 bg-[#C5A059]" />
    {children}
  </span>
);

export const PageHero = ({ kicker, title, subtitle, image, index }) => (
  <section className="relative flex min-h-[62vh] items-end overflow-hidden border-b border-[#1F2C4E] pt-28" data-testid="page-hero">
    {image && (
      <div className="absolute inset-0">
        <img src={image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-[#0A1128]/70 to-[#0A1128]/40" />
      </div>
    )}
    <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-14 md:px-10 md:pb-20">
      {index && <span className="font-editorial mb-4 block text-6xl italic text-[#C5A059]/60">{index}</span>}
      <Kicker>{kicker}</Kicker>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="font-display mt-5 max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl"
      >
        {title}
      </motion.h1>
      {subtitle && <p className="mt-6 max-w-2xl text-base text-[#A0AABF] md:text-lg">{subtitle}</p>}
    </div>
  </section>
);

export const GoldButton = ({ to, children, className = "", ...props }) => (
  <Link
    to={to}
    className={`inline-flex items-center justify-center gap-2 rounded-sm bg-[#C5A059] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-[#0A1128] transition-colors duration-300 hover:bg-[#D4AF37] active:scale-[0.98] ${className}`}
    {...props}
  >
    {children}
  </Link>
);

export const GhostButton = ({ to, children, className = "", ...props }) => (
  <Link
    to={to}
    className={`inline-flex items-center justify-center gap-2 rounded-sm border border-[#1F2C4E] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white transition-colors duration-300 hover:border-[#C5A059] hover:text-[#C5A059] ${className}`}
    {...props}
  >
    {children}
  </Link>
);
