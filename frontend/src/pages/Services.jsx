import PageMeta from "../components/PageMeta";
import ServiceCategory from "../components/ServiceCategory";
import { Reveal } from "../components/Reveal";
import { PageHero } from "../components/ui-kit";
import { SERVICE_CATEGORIES } from "../lib/data";

export default function Services() {
  return (
    <div data-testid="services-page">
      <PageMeta
        title="Services — CA Global Ventures"
        description="A Sweden-based company offering import and export, project management, and digital and customer services."
      />
      <PageHero
        kicker="Our Services"
        title="How we can help you."
        subtitle="Three focused areas — import & export, project management, and digital & customer services — each delivered with real attention and care."
      />

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col divide-y divide-[#E4E9F2]">
          {SERVICE_CATEGORIES.map((cat) => (
            <Reveal key={cat.id} className="py-14 first:pt-0 last:pb-0">
              <ServiceCategory category={cat} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
