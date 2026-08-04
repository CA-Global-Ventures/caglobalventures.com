import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Images } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { PageHero, PrimaryButton } from "../components/ui-kit";
import { Reveal } from "../components/Reveal";
import { listGallery, fileUrl } from "../lib/api";

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    listGallery()
      .then((res) => setItems(res.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div data-testid="gallery-page">
      <PageMeta
        title="Gallery — CA Global Ventures AB"
        description="A visual look at CA Global Ventures AB — product images and media from our work."
      />
      <PageHero
        kicker="Gallery"
        title="A visual look at our work."
        subtitle="Product images and media, curated as our journey grows."
      />

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3" data-testid="gallery-loading">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 animate-pulse rounded-2xl bg-[#EEF2F8]" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <Reveal className="flex flex-col items-center gap-5 rounded-3xl border border-[#E4E9F2] bg-[#F5F8FC] p-16 text-center" data-testid="gallery-empty">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0FE] text-[#1D4ED8]">
              <Images className="h-7 w-7" strokeWidth={1.6} />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#0A2540]">Our gallery is coming soon.</h3>
            <p className="max-w-md text-[#5B6B84]">We're a new company and are adding images as we grow. In the meantime, we'd love to hear from you.</p>
            <PrimaryButton to="/contact">Contact Us</PrimaryButton>
          </Reveal>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3" data-testid="gallery-grid">
            {items.map((item, i) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                onClick={() => setLightbox(item)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E4E9F2] bg-white card-shadow"
                data-testid={`gallery-item-${i}`}
              >
                <img
                  src={fileUrl(item.id)}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {item.title && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A2540]/80 to-transparent p-4 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="font-display text-sm font-semibold text-white">{item.title}</span>
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        )}
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0A2540]/90 p-5 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
            data-testid="gallery-lightbox"
          >
            <button className="absolute right-6 top-6 text-white" onClick={() => setLightbox(null)}><X className="h-7 w-7" /></button>
            <motion.img
              initial={{ scale: 0.92 }} animate={{ scale: 1 }}
              src={fileUrl(lightbox.id)} alt={lightbox.title}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
