import { HeartHandshake, MessageSquare, BadgeCheck, Handshake, Globe, LifeBuoy, Compass, Target } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { PageHero, Kicker, PrimaryButton } from "../components/ui-kit";
import { ABOUT, WHY, VISION, MISSION, IMG } from "../lib/data";

const ICONS = { HeartHandshake, MessageSquare, BadgeCheck, Handshake, Globe, LifeBuoy };

export default function About() {
  return (
    <div data-testid="about-page">
      <PageMeta
        title="About — CA Global Ventures"
        description="CA Global Ventures is a newly launched venture based in Sweden with a vision to connect global markets through quality products and professional services."
      />
      <PageHero
        kicker="About Us"
        title="A newly launched venture, based in Sweden."
        subtitle="We're at the very beginning of our journey — and we're building it on professionalism, integrity, and real value for every customer."
      />

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <Kicker>Who we are</Kicker>
            <p className="mt-6 text-lg leading-relaxed text-[#5B6B84] md:text-xl">
              {ABOUT.intro}
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#5B6B84]">
              As a young company, we don't claim decades of history — instead, we bring fresh energy, close attention, and a genuine commitment to doing right by the people we work with. Every conversation matters to us, and every relationship is one we hope to grow over the long term.
            </p>
            <div className="mt-8"><PrimaryButton to="/contact">Get in touch</PrimaryButton></div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-3xl border border-[#E4E9F2] card-shadow">
              <img src={IMG.hero} alt="A Nordic harbour representing CA Global Ventures' global outlook" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-[#E4E9F2] bg-[#F5F8FC]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
          <Reveal className="mb-12">
            <Kicker>Why choose us</Kicker>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#0A2540] md:text-4xl">What we stand for</h2>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w) => {
              const Icon = ICONS[w.icon];
              return (
                <StaggerItem key={w.title} className="rounded-2xl border border-[#E4E9F2] bg-white p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:card-shadow">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#1D4ED8]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display mt-4 font-bold text-[#0A2540]">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5B6B84]">{w.desc}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <Stagger className="grid gap-6 md:grid-cols-2">
          <StaggerItem className="rounded-3xl border border-[#E4E9F2] bg-white p-9 card-shadow md:p-11">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#1D4ED8]"><Compass className="h-6 w-6" strokeWidth={1.7} /></div>
            <h3 className="font-display mt-6 text-2xl font-bold text-[#0A2540]">Our Vision</h3>
            <p className="mt-3 text-lg leading-relaxed text-[#5B6B84]">{VISION}</p>
          </StaggerItem>
          <StaggerItem className="rounded-3xl border border-[#0A2540] bg-[#0A2540] p-9 card-shadow md:p-11">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white"><Target className="h-6 w-6" strokeWidth={1.7} /></div>
            <h3 className="font-display mt-6 text-2xl font-bold text-white">Our Mission</h3>
            <p className="mt-3 text-lg leading-relaxed text-[#A7B6CC]">{MISSION}</p>
          </StaggerItem>
        </Stagger>
      </section>
    </div>
  );
}
