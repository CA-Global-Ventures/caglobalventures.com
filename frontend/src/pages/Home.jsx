import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowRight, Quote as QuoteIcon } from "lucide-react";
import PageMeta from "../components/PageMeta";
import TrustMarquee from "../components/TrustMarquee";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { Kicker, GoldButton, GhostButton } from "../components/ui-kit";
import { COMPANY, IMG, SERVICES, STATS, TESTIMONIALS, PROMOS, CLIENTS } from "../lib/data";

const heroLines = ["Connecting", "Markets,", "Delivering Quality"];

const lineVariant = {
  hidden: { y: "110%" },
  show: (i) => ({ y: "0%", transition: { duration: 0.9, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] } }),
};

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const overlay = useTransform(scrollYProgress, [0, 1], [0.55, 0.85]);

  return (
    <section ref={ref} className="relative flex min-h-screen items-center overflow-hidden" data-testid="hero">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img src={IMG.heroShip} alt="Cargo ship crossing the ocean at sunset" className="h-full w-full object-cover" />
      </motion.div>
      <motion.div style={{ opacity: overlay }} className="absolute inset-0 bg-[#0A1128]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-transparent to-[#0A1128]/40" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pt-28 md:px-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          <Kicker>Sweden · Serving Global Markets</Kicker>
        </motion.div>

        <h1 className="font-display mt-6 text-[13vw] font-extrabold leading-[0.92] tracking-tight text-white sm:text-[10vw] lg:text-[8.5vw]">
          {heroLines.map((line, i) => (
            <span key={i} className="line-mask">
              <motion.span custom={i} variants={lineVariant} initial="hidden" animate="show" className="block">
                {i === 2 ? <span className="text-[#C5A059]">{line}</span> : line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 flex max-w-2xl flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="text-base text-[#A0AABF] md:text-lg">
            A Sweden-based partner for <span className="text-white">wholesale trade, import & export, photography</span>, and <span className="text-white">driving instruction</span> — built for a global B2B and B2C audience.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <GoldButton to="/quote" data-testid="hero-quote-btn">Get a Quote <ArrowUpRight className="h-4 w-4" /></GoldButton>
          <GhostButton to="/services" data-testid="hero-services-btn">Explore Services</GhostButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#A0AABF]">Scroll</span>
        <div className="h-10 w-px overflow-hidden bg-[#1F2C4E]">
          <motion.div className="h-1/2 w-full bg-[#C5A059]" animate={{ y: ["-100%", "200%"] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }} />
        </div>
      </motion.div>
    </section>
  );
}

function Stats() {
  return (
    <section className="border-b border-[#1F2C4E] bg-[#0A1128]">
      <Stagger className="mx-auto grid max-w-[1400px] grid-cols-2 divide-x divide-y divide-[#1F2C4E] px-0 md:grid-cols-4 md:divide-y-0">
        {STATS.map((s) => (
          <StaggerItem key={s.label} className="px-6 py-10 md:px-10 md:py-14">
            <div className="font-display text-4xl font-extrabold text-[#C5A059] md:text-5xl">{s.value}</div>
            <div className="mt-2 text-sm text-[#A0AABF]">{s.label}</div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function ServiceBento() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32" data-testid="services-bento">
      <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Kicker>What we do</Kicker>
          <h2 className="font-display mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            Four disciplines. One standard of quality.
          </h2>
        </div>
        <Link to="/services" className="link-underline shrink-0 text-sm text-[#C5A059]">View all services</Link>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {SERVICES.map((s, i) => {
          const span = [
            "md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7",
          ][i];
          return (
            <Reveal key={s.slug} delay={i * 0.08} className={span}>
              <Link
                to={`/services/${s.slug}`}
                className="group relative flex h-[340px] flex-col justify-end overflow-hidden rounded-lg border border-[#1F2C4E] p-8 transition-colors duration-500 hover:border-[#C5A059] md:h-[420px]"
                data-testid={`service-card-${s.slug}`}
              >
                <div className="absolute inset-0">
                  <img src={s.image} alt={s.title} className="h-full w-full object-cover opacity-40 transition-[transform,opacity] duration-700 group-hover:scale-105 group-hover:opacity-55" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-[#0A1128]/60 to-transparent" />
                </div>
                <div className="relative">
                  <span className="font-editorial text-4xl italic text-[#C5A059]">{s.index}</span>
                  <h3 className="font-display mt-3 text-2xl font-bold text-white md:text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-md text-sm text-[#A0AABF]">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#C5A059]">
                    Discover <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Manifesto() {
  const chapters = [
    { n: "01", t: "Rooted in Sweden", d: "Nordic standards of reliability, transparency, and craft underpin everything we ship." },
    { n: "02", t: "Built for the world", d: "An established logistics network moves your goods across the EU, UK, Asia, and the Middle East." },
    { n: "03", t: "Quality, non-negotiable", d: "From cold-chain seafood to studio imagery, we obsess over the details others overlook." },
  ];
  return (
    <section className="border-y border-[#1F2C4E] bg-[#111A38]" data-testid="manifesto">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 py-24 md:grid-cols-[0.9fr_1.1fr] md:px-10 md:py-32">
        <Reveal>
          <Kicker>Our philosophy</Kicker>
          <p className="font-editorial mt-6 text-3xl italic leading-snug text-white md:text-4xl">
            "We treat every consignment, every frame, and every lesson as a promise — {" "}
            <span className="text-[#C5A059]">connecting markets, delivering quality.</span>"
          </p>
          <GhostButton to="/about" className="mt-10">Read our story</GhostButton>
        </Reveal>
        <div className="flex flex-col divide-y divide-[#1F2C4E]">
          {chapters.map((c, i) => (
            <Reveal key={c.n} delay={i * 0.1} className="flex gap-6 py-7 first:pt-0">
              <span className="font-editorial text-3xl italic text-[#C5A059]">{c.n}</span>
              <div>
                <h3 className="font-display text-xl font-bold text-white">{c.t}</h3>
                <p className="mt-2 text-[#A0AABF]">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Promos() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <Reveal className="mb-14">
        <Kicker>Promotions & Offers</Kicker>
        <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-white md:text-5xl">Partner perks worth claiming.</h2>
      </Reveal>
      <Stagger className="grid gap-4 md:grid-cols-3">
        {PROMOS.map((p) => (
          <StaggerItem key={p.title} className="group rounded-lg border border-[#1F2C4E] bg-[#0A1128] p-8 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-[#C5A059]">
            <span className="inline-block rounded-full border border-[#C5A059]/40 px-3 py-1 text-xs uppercase tracking-wider text-[#C5A059]">{p.badge}</span>
            <h3 className="font-display mt-5 text-xl font-bold text-white">{p.title}</h3>
            <p className="mt-3 text-sm text-[#A0AABF]">{p.desc}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function TestimonialsPreview() {
  return (
    <section className="border-y border-[#1F2C4E] bg-[#111A38]">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Kicker>Social proof</Kicker>
            <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-white md:text-5xl">Trusted across the trade.</h2>
          </div>
          <Link to="/testimonials" className="link-underline shrink-0 text-sm text-[#C5A059]">All testimonials</Link>
        </Reveal>
        <Stagger className="grid gap-4 md:grid-cols-2">
          {TESTIMONIALS.slice(0, 2).map((t) => (
            <StaggerItem key={t.name} className="rounded-lg border border-[#1F2C4E] bg-[#0A1128] p-8">
              <QuoteIcon className="h-8 w-8 text-[#C5A059]" />
              <p className="font-editorial mt-5 text-xl italic leading-relaxed text-white">"{t.quote}"</p>
              <div className="mt-6 flex items-center justify-between border-t border-[#1F2C4E] pt-5">
                <div>
                  <div className="font-display font-bold text-white">{t.name}</div>
                  <div className="text-sm text-[#A0AABF]">{t.role}</div>
                </div>
                <span className="text-xs uppercase tracking-wider text-[#C5A059]">{t.tag}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 opacity-60">
          {CLIENTS.map((c) => <span key={c} className="font-display text-sm tracking-widest text-[#A0AABF]">{c}</span>)}
        </Reveal>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden" data-testid="home-cta">
      <img src={IMG.handshake} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-[#0A1128]/70" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-28 text-center md:px-10 md:py-36">
        <Reveal>
          <h2 className="font-display mx-auto max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
            Let's build your next trade route.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[#A0AABF]">
            Tell us what you need — wholesale volumes, cross-border logistics, a campaign shoot, or driving lessons. We'll respond within one business day.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <GoldButton to="/quote">Get a Quote <ArrowUpRight className="h-4 w-4" /></GoldButton>
            <GhostButton to="/contact">Contact Us</GhostButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div data-testid="home-page">
      <PageMeta title="CA Ventures — Connecting Markets, Delivering Quality" description={`${COMPANY.name}: Sweden-based global partner for wholesale trade, import & export, photography, and driving instruction.`} />
      <Hero />
      <TrustMarquee />
      <Stats />
      <ServiceBento />
      <Manifesto />
      <Promos />
      <TestimonialsPreview />
      <CTA />
    </div>
  );
}
