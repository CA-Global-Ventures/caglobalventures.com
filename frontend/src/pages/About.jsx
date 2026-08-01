import PageMeta from "../components/PageMeta";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { PageHero, Kicker, GoldButton } from "../components/ui-kit";
import { COMPANY, IMG, STATS } from "../lib/data";

const VALUES = [
  { n: "01", t: "Integrity", d: "Transparent pricing, honest timelines, and documentation done right." },
  { n: "02", t: "Reliability", d: "We show up, follow through, and keep your supply chain moving." },
  { n: "03", t: "Craft", d: "A Nordic eye for detail across trade, logistics, and imagery." },
  { n: "04", t: "Partnership", d: "We grow when our clients grow — long-term relationships over quick wins." },
];

export default function About() {
  return (
    <div data-testid="about-page">
      <PageMeta title="About — CA Ventures" description="The story, mission, and values behind CA Ventures — a Sweden-based sole trader operating internationally across trade, logistics, photography, and driving instruction." />
      <PageHero
        kicker="About Us"
        title="A Sweden-based trader with a genuinely global outlook."
        subtitle="CA Ventures is an enskild näringsverksamhet built on a simple belief — that reliable trade and honest craft translate across every border."
        image={IMG.stockholm}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-16 md:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <Kicker>Our story</Kicker>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-[#A0AABF]">
              <p>
                CA Ventures began with a straightforward idea: that a small, focused Swedish trader could deliver
                the reliability and quality usually reserved for far larger operations — and do it across borders.
              </p>
              <p>
                Today we operate four complementary service lines. In <span className="text-white">wholesale trade</span> we
                source and distribute quality goods, with a particular strength in Nordic seafood. Our <span className="text-white">import & export</span> arm
                moves consignments across continents with full EU compliance. Our <span className="text-white">photography</span> studio
                turns products into desire, and our <span className="text-white">driving instruction</span> shares that same commitment to
                patience and craft on the road.
              </p>
              <p className="font-editorial text-2xl italic text-white">
                "Connecting markets, delivering quality — it's not a slogan, it's how we operate every single day."
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-lg border border-[#1F2C4E]">
              <img src={IMG.handshake} alt="International business partnership" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-[#1F2C4E] bg-[#111A38]">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <Reveal className="mb-14">
            <Kicker>What we stand for</Kicker>
            <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-white md:text-5xl">Our values</h2>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <StaggerItem key={v.n} className="rounded-lg border border-[#1F2C4E] bg-[#0A1128] p-8 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-[#C5A059]">
                <span className="font-editorial text-4xl italic text-[#C5A059]">{v.n}</span>
                <h3 className="font-display mt-4 text-xl font-bold text-white">{v.t}</h3>
                <p className="mt-3 text-sm text-[#A0AABF]">{v.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map((s) => (
            <StaggerItem key={s.label} className="rounded-lg border border-[#1F2C4E] p-8 text-center">
              <div className="font-display text-4xl font-extrabold text-[#C5A059] md:text-5xl">{s.value}</div>
              <div className="mt-2 text-sm text-[#A0AABF]">{s.label}</div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-16 text-center">
          <p className="mx-auto max-w-xl text-[#A0AABF]">Registered in {COMPANY.country} · Org.nr {COMPANY.orgNumber} · VAT {COMPANY.vat}</p>
          <div className="mt-8"><GoldButton to="/contact">Work with us</GoldButton></div>
        </Reveal>
      </section>
    </div>
  );
}
