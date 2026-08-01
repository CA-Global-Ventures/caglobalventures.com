import { MapPin, Phone, Mail, MessageCircle, Clock, Linkedin, Instagram, Facebook } from "lucide-react";
import PageMeta from "../components/PageMeta";
import LeadForm from "../components/LeadForm";
import { Reveal } from "../components/Reveal";
import { PageHero, Kicker } from "../components/ui-kit";
import { COMPANY, IMG } from "../lib/data";

export default function Contact() {
  const details = [
    { icon: MapPin, label: "Address", value: COMPANY.address },
    { icon: Phone, label: "Phone", value: COMPANY.phone, href: `tel:${COMPANY.phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp Business", value: COMPANY.whatsapp, href: `https://wa.me/${COMPANY.whatsapp.replace(/[^0-9]/g, "")}` },
    { icon: Mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  ];

  return (
    <div data-testid="contact-page">
      <PageMeta title="Contact — CA Ventures" description="Get in touch with CA Ventures. Contact form, phone, WhatsApp Business, and email for international clients across time zones." />
      <PageHero
        kicker="Contact Us"
        title="Let's talk trade."
        subtitle="Reach us by form, phone, or WhatsApp. We cover international time zones and aim to reply within one business day."
        image={IMG.stockholm}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <Kicker>Get in touch</Kicker>
            <h2 className="font-display mt-5 text-3xl font-bold text-white md:text-4xl">We're here to help.</h2>

            <div className="mt-10 space-y-4">
              {details.map((d) => {
                const Inner = (
                  <div className="flex items-start gap-4 rounded-lg border border-[#1F2C4E] bg-[#111A38] p-5 transition-colors duration-300 hover:border-[#C5A059]">
                    <d.icon className="mt-1 h-5 w-5 shrink-0 text-[#C5A059]" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-[#A0AABF]">{d.label}</div>
                      <div className="font-display font-bold text-white">{d.value}</div>
                    </div>
                  </div>
                );
                return d.href ? (
                  <a key={d.label} href={d.href} target="_blank" rel="noreferrer" className="block" data-testid={`contact-${d.label.toLowerCase().split(" ")[0]}`}>{Inner}</a>
                ) : (
                  <div key={d.label} data-testid={`contact-${d.label.toLowerCase()}`}>{Inner}</div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-lg border border-[#C5A059]/40 bg-[#111A38] p-5">
              <Clock className="h-5 w-5 text-[#C5A059]" />
              <p className="text-sm text-[#A0AABF]">Support hours: <span className="text-white">Mon–Fri, 08:00–18:00 CET</span> — with async cover for global time zones.</p>
            </div>

            <div className="mt-6 flex gap-3">
              {[["linkedin", Linkedin], ["instagram", Instagram], ["facebook", Facebook]].map(([k, Icon]) => (
                <a key={k} href={COMPANY.socials[k]} target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#1F2C4E] text-[#A0AABF] transition-colors hover:border-[#C5A059] hover:text-[#C5A059]">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-lg border border-[#1F2C4E] bg-[#111A38] p-8 md:p-10">
              <h3 className="font-display text-2xl font-bold text-white">Send a message</h3>
              <p className="mt-2 text-sm text-[#A0AABF]">Fields marked * are required.</p>
              <div className="mt-8"><LeadForm variant="contact" /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
