import { Quote as QuoteIcon, Star } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { Stagger, StaggerItem, Reveal } from "../components/Reveal";
import { PageHero, Kicker, GoldButton } from "../components/ui-kit";
import { TESTIMONIALS, CLIENTS, IMG } from "../lib/data";

export default function Testimonials() {
  return (
    <div data-testid="testimonials-page">
      <PageMeta title="Testimonials — CA Ventures" description="What partners and clients say about CA Ventures across wholesale, import/export, photography, and driving instruction." />
      <PageHero
        kicker="Testimonials / Case Studies"
        title="The proof is in the partnerships."
        subtitle="Real words from the buyers, distributors, brands, and learners we work with every day."
        image={IMG.handshake}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Reveal className="mb-12 flex items-center gap-4">
          <div className="flex gap-1">{[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-[#C5A059] text-[#C5A059]" />)}</div>
          <span className="text-[#A0AABF]">Rated <span className="text-white">4.9/5</span> across 40+ partner reviews</span>
        </Reveal>

        <Stagger className="grid gap-4 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <StaggerItem key={t.name} className="flex flex-col justify-between rounded-lg border border-[#1F2C4E] bg-[#111A38] p-8 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-[#C5A059]">
              <div>
                <QuoteIcon className="h-9 w-9 text-[#C5A059]" />
                <p className="font-editorial mt-5 text-2xl italic leading-relaxed text-white">"{t.quote}"</p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-[#1F2C4E] pt-5">
                <div>
                  <div className="font-display font-bold text-white">{t.name}</div>
                  <div className="text-sm text-[#A0AABF]">{t.role}</div>
                </div>
                <span className="rounded-full border border-[#C5A059]/40 px-3 py-1 text-xs uppercase tracking-wider text-[#C5A059]">{t.tag}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-20 rounded-lg border border-[#1F2C4E] bg-[#0A1128] p-10 text-center md:p-14">
          <Kicker className="justify-center">Trusted by</Kicker>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-5 opacity-70">
            {CLIENTS.map((c) => <span key={c} className="font-display text-lg tracking-widest text-[#A0AABF]">{c}</span>)}
          </div>
          <div className="mt-10"><GoldButton to="/quote">Become a partner</GoldButton></div>
        </Reveal>
      </section>
    </div>
  );
}
