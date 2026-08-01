import { Clock, ShieldCheck, Banknote, Truck } from "lucide-react";
import PageMeta from "../components/PageMeta";
import LeadForm from "../components/LeadForm";
import { Reveal } from "../components/Reveal";
import { PageHero, Kicker } from "../components/ui-kit";
import { IMG } from "../lib/data";

const PERKS = [
  { icon: Clock, t: "1 business-day reply", d: "We respond fast, across time zones." },
  { icon: Banknote, t: "Tiered bulk pricing", d: "Volume discounts for wholesale partners." },
  { icon: ShieldCheck, t: "No obligation", d: "A quote is just the start of a conversation." },
  { icon: Truck, t: "Logistics included", d: "Shipping and customs factored into every quote." },
];

export default function Quote() {
  return (
    <div data-testid="quote-page">
      <PageMeta title="Get a Quote — CA Ventures" description="Request a tailored B2B quote for wholesale, import/export, photography, or driving instruction. We reply within one business day." />
      <PageHero
        kicker="Pricing / Get a Quote"
        title="Tell us what you need. We'll price it fairly."
        subtitle="For wholesale and trade, we work on request-quote rather than instant checkout — so you get pricing tuned to your volumes and destination."
        image={IMG.warehouse}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <Kicker>Why request a quote</Kicker>
            <h2 className="font-display mt-5 text-3xl font-bold text-white md:text-4xl">Built for B2B buyers.</h2>
            <p className="mt-4 text-[#A0AABF]">Wholesale and cross-border trade have too many variables for a fixed price tag. Share your requirements and we'll return a clear, itemised proposal.</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {PERKS.map((p) => (
                <div key={p.t} className="rounded-lg border border-[#1F2C4E] bg-[#111A38] p-6">
                  <p.icon className="h-6 w-6 text-[#C5A059]" strokeWidth={1.5} />
                  <h3 className="font-display mt-4 font-bold text-white">{p.t}</h3>
                  <p className="mt-1 text-sm text-[#A0AABF]">{p.d}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-lg border border-[#1F2C4E] bg-[#111A38] p-8 md:p-10">
              <h3 className="font-display text-2xl font-bold text-white">Request your quote</h3>
              <p className="mt-2 text-sm text-[#A0AABF]">Fields marked * are required.</p>
              <div className="mt-8"><LeadForm variant="quote" /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
