import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { PageHero } from "../components/ui-kit";
import { IMG } from "../lib/data";

const ITEMS = [
  { src: IMG.seafood, cat: "Products", label: "Nordic seafood selection", span: "row-span-2" },
  { src: IMG.studio, cat: "Photography", label: "Studio campaign setup", span: "" },
  { src: IMG.heroShip, cat: "Trade", label: "Ocean freight in transit", span: "" },
  { src: IMG.camera, cat: "Photography", label: "Product packshot detail", span: "row-span-2" },
  { src: IMG.warehouse, cat: "Trade", label: "Distribution warehouse", span: "" },
  { src: IMG.driving, cat: "Instruction", label: "Behind the wheel", span: "" },
  { src: IMG.seafood2, cat: "Products", label: "Fresh catch on ice", span: "" },
  { src: IMG.stockholm, cat: "Trade", label: "Stockholm headquarters", span: "row-span-2" },
  { src: IMG.handshake, cat: "Trade", label: "Partnership signed", span: "" },
];

const CATS = ["All", "Products", "Photography", "Trade", "Instruction"];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const shown = filter === "All" ? ITEMS : ITEMS.filter((i) => i.cat === filter);

  return (
    <div data-testid="gallery-page">
      <PageMeta title="Gallery — CA Ventures" description="Portfolio of CA Ventures — photography samples, product imagery, and moments from our trade and logistics operations." />
      <PageHero
        kicker="Gallery / Portfolio"
        title="A curated look at our work."
        subtitle="Photography samples, product imagery, and scenes from our trade operations — treated with the same care we bring to every consignment."
        image={IMG.studio}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="mb-10 flex flex-wrap gap-3" data-testid="gallery-filters">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-5 py-2 font-display text-sm uppercase tracking-wider transition-colors duration-300 ${
                filter === c ? "border-[#C5A059] bg-[#C5A059] text-[#0A1128]" : "border-[#1F2C4E] text-[#A0AABF] hover:border-[#C5A059] hover:text-white"
              }`}
              data-testid={`filter-${c.toLowerCase()}`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-3">
          <AnimatePresence>
            {shown.map((item, i) => (
              <motion.button
                layout
                key={item.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightbox(item)}
                className={`group relative overflow-hidden rounded-lg border border-[#1F2C4E] ${item.span}`}
                data-testid={`gallery-item-${i}`}
              >
                <img src={item.src} alt={item.label} className="h-full w-full object-cover brightness-[0.8] transition-[transform,filter] duration-700 group-hover:scale-105 group-hover:brightness-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-5 text-left">
                  <span className="text-xs uppercase tracking-wider text-[#C5A059]">{item.cat}</span>
                  <div className="font-display font-bold text-white">{item.label}</div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0A1128]/95 p-5 backdrop-blur-md"
            onClick={() => setLightbox(null)}
            data-testid="gallery-lightbox"
          >
            <button className="absolute right-6 top-6 text-white" onClick={() => setLightbox(null)}><X className="h-7 w-7" /></button>
            <motion.img
              initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              src={lightbox.src} alt={lightbox.label}
              className="max-h-[85vh] max-w-full rounded-lg border border-[#1F2C4E] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
