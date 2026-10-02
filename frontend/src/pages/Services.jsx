import { Link } from "react-router-dom";
import { ArrowRight, Fish, ClipboardList, Laptop, Camera, Car } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { PageHero, Kicker, PrimaryButton } from "../components/ui-kit";
import { SERVICES } from "../lib/data";

const ICONS = { Fish, ClipboardList, Laptop, Camera, Car };

export default function Services() {
  return (
    <div data-testid="services-page">
      <PageMeta
        title="Services — CA Global Ventures"
        description="CA Global Ventures offers Fish & Seafood Export (B2B), Project Management Services (B2B), and Digital & Consumer Services (B2C). Contact us to discuss your requirements."
      />
      <PageHero
        kicker="Our Services"
        title="How we can help you."
        subtitle="Three focused services, each designed to create genuine value. As a new company, we bring real attention and care to every engagement."
      />

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <Stagger className="flex flex-col gap-6">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            const reverse = i % 2 === 1;
            return (
              <StaggerItem key={s.slug}>
                <div className={`grid overflow-hidden rounded-3xl border border-[#E4E9F2] bg-white card-shadow md:grid-cols-2 ${reverse ? "md:[&>div:first-child]:order-2" : ""}`} data-testid={`service-row-${s.slug}`}>
                  <div className="relative h-56 overflow-hidden md:h-auto">
                    <img src={s.image} alt={s.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#1D4ED8]">
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">{s.audience}</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#0A2540] md:text-3xl">{s.title}</h2>
                    <p className="max-w-lg leading-relaxed text-[#5B6B84]">{s.short}</p>
                    {s.offerings && (
                      <div className="mt-1 grid gap-3 border-t border-[#E4E9F2] pt-4" data-testid={`offerings-${s.slug}`}>
                        {s.offerings.map((o) => {
                          const OIcon = ICONS[o.icon];
                          return (
                            <div key={o.title} className="flex gap-3" data-testid={`offering-${o.title.toLowerCase().split(" ")[0]}`}>
                              {OIcon && (
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF0FE] text-[#1D4ED8]">
                                  <OIcon className="h-4 w-4" strokeWidth={1.7} />
                                </div>
                              )}
                              <div>
                                <div className="font-display text-sm font-bold text-[#0A2540]">{o.title}</div>
                                <p className="text-sm leading-relaxed text-[#5B6B84]">{o.desc}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                    <p className="font-display text-sm font-semibold text-[#0A2540]">{s.cta}</p>
                    <Link to="/contact" className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8]">
                      Contact us <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal className="mt-16 flex flex-col items-center gap-5 rounded-3xl border border-[#E4E9F2] bg-[#F5F8FC] p-12 text-center">
          <h3 className="font-display text-2xl font-bold text-[#0A2540] md:text-3xl">Have something else in mind?</h3>
          <p className="max-w-md text-[#5B6B84]">We're open to new opportunities and partnerships. Let's talk.</p>
          <PrimaryButton to="/contact">Contact Us</PrimaryButton>
        </Reveal>
      </section>
    </div>
  );
}
