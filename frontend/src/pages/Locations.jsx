import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Building2 } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { PageHero, Kicker, GoldButton } from "../components/ui-kit";
import { REGIONS, COMPANY, IMG } from "../lib/data";

const hq = REGIONS.find((r) => r.primary);

export default function Locations() {
  const [active, setActive] = useState(null);

  return (
    <div data-testid="locations-page">
      <PageMeta title="Locations — CA Ventures" description="CA Ventures headquarters in Stockholm, Sweden, with a global network spanning the EU, UK, Middle East, Asia, and North America." />
      <PageHero
        kicker="Locations of Operation"
        title="Headquartered in Sweden. Operating worldwide."
        subtitle="Our Stockholm base anchors a network of distribution hubs, customs gateways, and sourcing corridors across the globe."
        image={IMG.stockholm}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Reveal className="mb-12">
          <Kicker>Global network</Kicker>
          <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-white md:text-5xl">Explore our reach.</h2>
          <p className="mt-4 max-w-xl text-[#A0AABF]">Hover or tap a marker to see the role each location plays in our trade network.</p>
        </Reveal>

        <div
          className="relative aspect-[2/1] w-full overflow-hidden rounded-lg border border-[#1F2C4E] bg-[#0A1128]"
          data-testid="locations-map"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(160,170,191,0.14) 1px, transparent 0)",
            backgroundSize: "26px 26px",
          }}
        >
          {/* connecting lines from HQ */}
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            {REGIONS.filter((r) => !r.primary).map((r) => (
              <motion.line
                key={r.name}
                x1={`${hq.x}%`} y1={`${hq.y}%`} x2={`${r.x}%`} y2={`${r.y}%`}
                stroke="#C5A059" strokeWidth="1" strokeDasharray="4 5" opacity="0.35"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            ))}
          </svg>

          {REGIONS.map((r) => (
            <button
              key={r.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${r.x}%`, top: `${r.y}%` }}
              onMouseEnter={() => setActive(r.name)}
              onMouseLeave={() => setActive(null)}
              onClick={() => setActive(active === r.name ? null : r.name)}
              data-testid={`map-marker-${r.name.replace(/[^a-zA-Z]/g, "")}`}
            >
              <span className="relative flex items-center justify-center">
                {r.primary && (
                  <motion.span
                    className="absolute h-6 w-6 rounded-full bg-[#C5A059]/30"
                    animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ repeat: Infinity, duration: 2.4 }}
                  />
                )}
                <span className={`relative h-3 w-3 rounded-full ring-2 ring-[#0A1128] ${r.primary ? "bg-[#C5A059]" : "bg-white"}`} />
              </span>

              {active === r.name && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  className="absolute left-1/2 top-5 z-10 w-48 -translate-x-1/2 rounded-md border border-[#1F2C4E] bg-[#111A38] p-3 text-left shadow-xl"
                >
                  <div className="font-display text-sm font-bold text-white">{r.name}</div>
                  <div className="text-xs text-[#C5A059]">{r.city}</div>
                  <div className="mt-1 text-xs text-[#A0AABF]">{r.note}</div>
                </motion.div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          <Reveal className="rounded-lg border border-[#C5A059]/40 bg-[#111A38] p-8">
            <Building2 className="h-7 w-7 text-[#C5A059]" />
            <h3 className="font-display mt-4 text-xl font-bold text-white">Headquarters & Warehouse</h3>
            <p className="mt-3 flex items-start gap-2 text-[#A0AABF]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" /> {COMPANY.address}
            </p>
            <p className="mt-2 text-sm text-[#A0AABF]">Primary cold-chain storage and distribution centre.</p>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-4">
            {REGIONS.filter((r) => !r.primary).map((r) => (
              <StaggerItem key={r.name} className="rounded-lg border border-[#1F2C4E] p-6">
                <div className="font-display font-bold text-white">{r.name}</div>
                <div className="text-sm text-[#C5A059]">{r.city}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal className="mt-16"><GoldButton to="/contact">Visit or contact us</GoldButton></Reveal>
      </section>
    </div>
  );
}
