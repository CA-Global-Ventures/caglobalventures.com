import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Star } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Kicker, PrimaryButton } from "./ui-kit";
import { listPartners, fileUrl } from "../lib/api";

function Logo({ partner }) {
  if (partner.logo_media_id) {
    return (
      <img
        src={fileUrl(partner.logo_media_id)}
        alt={`${partner.name} logo`}
        className="h-12 w-12 rounded-xl object-contain"
      />
    );
  }
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0FE] font-display text-lg font-bold text-[#1D4ED8]">
      {partner.name?.[0]?.toUpperCase() || <Building2 className="h-5 w-5" />}
    </div>
  );
}

export default function PartnersSection() {
  const [partners, setPartners] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    listPartners()
      .then((res) => setPartners(res.data))
      .catch(() => setPartners([]))
      .finally(() => setLoaded(true));
  }, []);

  if (!loaded) return null; // section is always published once loaded

  return (
    <section className="border-t border-[#E4E9F2] bg-white" data-testid="partners-section">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <Reveal className="mb-12 max-w-2xl">
          <Kicker>Our Global Business Partners</Kicker>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#0A2540] md:text-4xl">
            The people and companies we build with.
          </h2>
          <p className="mt-4 text-[#5B6B84]">
            We're proud to collaborate with partners across markets and industries as we grow.
          </p>
        </Reveal>

        {partners.length === 0 ? (
          <Reveal className="flex flex-col items-start gap-5 rounded-2xl border border-dashed border-[#E4E9F2] bg-[#F5F8FC] p-10" data-testid="partners-empty">
            <p className="max-w-2xl text-[#5B6B84]">We are building a network of trusted partners across Europe and Asia. Interested in working with us? Get in touch.</p>
            <PrimaryButton to="/contact" data-testid="become-partner-btn">Become a Partner</PrimaryButton>
          </Reveal>
        ) : (
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((p) => {
            const card = (
              <div className="flex h-full flex-col rounded-2xl border border-[#E4E9F2] bg-white p-6 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 card-shadow hover:card-shadow-hover">
                <div className="flex items-start justify-between gap-3">
                  <Logo partner={p} />
                  {p.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF0FE] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                      <Star className="h-3 w-3 fill-[#1D4ED8]" /> Featured
                    </span>
                  )}
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-[#0A2540]">{p.name}</h3>
                {(p.country || p.industry) && (
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    {[p.country, p.industry].filter(Boolean).join(" · ")}
                  </p>
                )}
                {p.description && <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5B6B84]">{p.description}</p>}
                {p.website && (
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8]">
                    Visit website <ArrowUpRight className="h-4 w-4" />
                  </span>
                )}
              </div>
            );
            return (
              <StaggerItem key={p.id} data-testid={`partner-card-${p.id}`}>
                {p.website ? (
                  <a href={p.website} target="_blank" rel="noreferrer" className="block h-full">{card}</a>
                ) : (
                  <div className="h-full">{card}</div>
                )}
              </StaggerItem>
            );
          })}
        </Stagger>
        )}
      </div>
    </section>
  );
}
