import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Fish, ClipboardList, Laptop,
  HeartHandshake, MessageSquare, BadgeCheck, Handshake, Globe, LifeBuoy, Target, Compass,
} from "lucide-react";
import PageMeta from "../components/PageMeta";
import PartnersSection from "../components/PartnersSection";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { Kicker, PrimaryButton, SecondaryButton } from "../components/ui-kit";
import { COMPANY, HERO, SERVICES, WHY, VISION, MISSION, IMG } from "../lib/data";

const ICONS = { Fish, ClipboardList, Laptop, HeartHandshake, MessageSquare, BadgeCheck, Handshake, Globe, LifeBuoy };

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#F5F8FC] pt-32 md:pt-40" data-testid="hero">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 pb-16 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:pb-24">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Kicker>Newly established · Based in Sweden</Kicker>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-[#0A2540] sm:text-5xl lg:text-[3.75rem]"
          >
            {HERO.headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#5B6B84] md:text-lg"
          >
            {HERO.sub}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <PrimaryButton to="/contact" data-testid="hero-contact-btn">Contact Us <ArrowRight className="h-4 w-4" /></PrimaryButton>
            <SecondaryButton to="/contact" data-testid="hero-consult-btn">Get a Free Consultation</SecondaryButton>
          </motion.div>
        </div>

        <motion.div
          style={{ y }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl border border-[#E4E9F2] card-shadow">
            <img src={IMG.hero} alt="Global business connections from Sweden — a calm Nordic harbour" className="h-[300px] w-full object-cover md:h-[460px]" />
          </div>
          <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-[#E4E9F2] bg-white px-5 py-4 card-shadow md:block">
            <div className="font-display text-sm font-bold text-[#0A2540]">Södertälje, Sweden</div>
            <div className="text-xs text-[#5B6B84]">A global outlook, a local base</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28" data-testid="services-preview">
      <Reveal className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <Kicker>What we do</Kicker>
          <h2 className="font-display mt-4 max-w-xl text-3xl font-bold tracking-tight text-[#0A2540] md:text-4xl">
            Our services
          </h2>
        </div>
        <Link to="/services" className="link-underline shrink-0 text-sm font-semibold text-[#1D4ED8]">View all services</Link>
      </Reveal>

      <Stagger className="grid gap-6 md:grid-cols-3">
        {SERVICES.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <StaggerItem key={s.slug}>
              <div className="group flex h-full flex-col rounded-2xl border border-[#E4E9F2] bg-white p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 card-shadow hover:card-shadow-hover" data-testid={`service-card-${s.slug}`}>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#1D4ED8] transition-colors duration-300 group-hover:bg-[#1D4ED8] group-hover:text-white">
                  <Icon className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <span className="mt-5 text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">{s.audience}</span>
                <h3 className="font-display mt-2 text-xl font-bold text-[#0A2540]">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5B6B84]">{s.short}</p>
                <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8]">
                  Contact us to discuss <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="border-y border-[#E4E9F2] bg-[#F5F8FC]" data-testid="why-choose">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <Reveal className="mb-12">
          <Kicker>Why choose us</Kicker>
          <h2 className="font-display mt-4 max-w-2xl text-3xl font-bold tracking-tight text-[#0A2540] md:text-4xl">
            A fresh start, built on the right principles.
          </h2>
        </Reveal>
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => {
            const Icon = ICONS[w.icon];
            return (
              <StaggerItem key={w.title} className="flex gap-4 rounded-2xl border border-[#E4E9F2] bg-white p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:card-shadow">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#1D4ED8]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-[#0A2540]">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5B6B84]">{w.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

function VisionMission() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
      <Stagger className="grid gap-6 md:grid-cols-2">
        <StaggerItem className="rounded-3xl border border-[#E4E9F2] bg-white p-9 card-shadow md:p-11">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#1D4ED8]">
            <Compass className="h-6 w-6" strokeWidth={1.7} />
          </div>
          <h3 className="font-display mt-6 text-2xl font-bold text-[#0A2540]">Our Vision</h3>
          <p className="mt-3 text-lg leading-relaxed text-[#5B6B84]">{VISION}</p>
        </StaggerItem>
        <StaggerItem className="rounded-3xl border border-[#0A2540] bg-[#0A2540] p-9 card-shadow md:p-11">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white">
            <Target className="h-6 w-6" strokeWidth={1.7} />
          </div>
          <h3 className="font-display mt-6 text-2xl font-bold text-white">Our Mission</h3>
          <p className="mt-3 text-lg leading-relaxed text-[#A7B6CC]">{MISSION}</p>
        </StaggerItem>
      </Stagger>
    </section>
  );
}

function CTA() {
  return (
    <section className="border-t border-[#E4E9F2] bg-[#F5F8FC]" data-testid="home-cta">
      <div className="mx-auto max-w-[1200px] px-5 py-20 text-center md:px-8 md:py-28">
        <Reveal>
          <h2 className="font-display mx-auto max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#0A2540] md:text-5xl">
            Let's start a conversation.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[#5B6B84]">
            We're a new company eager to build genuine, long-term relationships. Tell us what you need — we'd love to help.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <PrimaryButton to="/contact">Contact Us <ArrowUpRight className="h-4 w-4" /></PrimaryButton>
            <SecondaryButton to="/services">Explore Services</SecondaryButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div data-testid="home-page">
      <PageMeta
        title="CA Global Ventures — Building Global Business Connections from Sweden"
        description="CA Global Ventures is a newly established Sweden-based company connecting businesses and customers through quality products and professional services. Contact us to start a conversation."
      />
      <Hero />
      <ServicesPreview />
      <WhyChoose />
      <VisionMission />
      <PartnersSection />
      <CTA />
    </div>
  );
}
