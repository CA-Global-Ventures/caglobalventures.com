import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { PageHero, Kicker, GoldButton } from "../components/ui-kit";
import { SERVICES } from "../lib/data";

export default function Services() {
  return (
    <div data-testid="services-page">
      <PageMeta title="Services — CA Ventures" description="Wholesale trade, import & export, photography, and driving instruction — four specialised service lines from CA Ventures." />
      <PageHero
        kicker="Services & Products"
        title="Four service lines, each built for a different audience."
        subtitle="We split our expertise into focused disciplines so every client — from wholesale buyers to individual learners — gets specialist attention."
        image={SERVICES[1].hero}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Stagger className="flex flex-col gap-4">
          {SERVICES.map((s) => (
            <StaggerItem key={s.slug}>
              <Link
                to={`/services/${s.slug}`}
                className="group grid overflow-hidden rounded-lg border border-[#1F2C4E] transition-colors duration-500 hover:border-[#C5A059] md:grid-cols-[1fr_1.4fr]"
                data-testid={`service-row-${s.slug}`}
              >
                <div className="relative h-56 overflow-hidden md:h-auto">
                  <img src={s.image} alt={s.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0A1128]/30" />
                </div>
                <div className="flex flex-col justify-center gap-3 bg-[#0A1128] p-8 md:p-12">
                  <div className="flex items-center gap-4">
                    <span className="font-editorial text-3xl italic text-[#C5A059]">{s.index}</span>
                    <span className="text-xs uppercase tracking-wider text-[#A0AABF]">{s.audience}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white md:text-4xl">{s.title}</h2>
                  <p className="max-w-lg text-[#A0AABF]">{s.short}</p>
                  <span className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#C5A059]">
                    Explore this service <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-16 flex flex-col items-center gap-6 rounded-lg border border-[#1F2C4E] bg-[#111A38] p-12 text-center">
          <h3 className="font-display text-2xl font-bold text-white md:text-3xl">Not sure which service fits?</h3>
          <p className="max-w-md text-[#A0AABF]">Tell us your goal and we'll point you to the right team.</p>
          <GoldButton to="/quote">Get a Quote</GoldButton>
        </Reveal>
      </section>
    </div>
  );
}
