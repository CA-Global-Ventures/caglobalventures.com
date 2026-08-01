import { useParams, Navigate, Link } from "react-router-dom";
import { Check, ArrowUpRight, ArrowLeft } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { PageHero, Kicker, GoldButton } from "../components/ui-kit";
import { SERVICES } from "../lib/data";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return <Navigate to="/services" replace />;

  return (
    <div data-testid="service-detail-page">
      <PageMeta title={`${service.title} — CA Ventures`} description={service.short} />
      <PageHero kicker={service.audience} title={service.title} subtitle={service.intro} image={service.hero} index={service.index} />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Link to="/services" className="mb-12 inline-flex items-center gap-2 text-sm text-[#A0AABF] transition-colors hover:text-[#C5A059]">
          <ArrowLeft className="h-4 w-4" /> All services
        </Link>

        <div className="grid gap-16 md:grid-cols-[1fr_1fr]">
          <Reveal>
            <Kicker>What's included</Kicker>
            <h2 className="font-display mt-5 text-3xl font-bold text-white md:text-4xl">Categories & capabilities</h2>
            <ul className="mt-8 space-y-4">
              {service.categories.map((c) => (
                <li key={c} className="flex items-start gap-3 border-b border-[#1F2C4E] pb-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A059]" />
                  <span className="text-[#F8F9FA]">{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-lg border border-[#1F2C4E]">
              <img src={service.image} alt={service.title} className="h-72 w-full object-cover md:h-96" />
            </div>
          </Reveal>
        </div>

        <Stagger className="mt-20 grid gap-4 md:grid-cols-3">
          {service.points.map((p) => (
            <StaggerItem key={p.t} className="rounded-lg border border-[#1F2C4E] bg-[#111A38] p-8 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-[#C5A059]">
              <h3 className="font-display text-xl font-bold text-[#C5A059]">{p.t}</h3>
              <p className="mt-3 text-[#A0AABF]">{p.d}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-20 flex flex-col items-start gap-6 rounded-lg border border-[#1F2C4E] bg-gradient-to-br from-[#111A38] to-[#0A1128] p-10 md:flex-row md:items-center md:justify-between md:p-14">
          <div>
            <h3 className="font-display text-2xl font-bold text-white md:text-3xl">Ready to start with {service.title.toLowerCase()}?</h3>
            <p className="mt-3 max-w-lg text-[#A0AABF]">Request a tailored quote and we'll respond within one business day.</p>
          </div>
          <GoldButton to="/quote">Get a Quote <ArrowUpRight className="h-4 w-4" /></GoldButton>
        </Reveal>
      </section>
    </div>
  );
}
