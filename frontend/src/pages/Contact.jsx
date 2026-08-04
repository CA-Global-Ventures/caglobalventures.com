import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import PageMeta from "../components/PageMeta";
import LeadForm from "../components/LeadForm";
import { Reveal } from "../components/Reveal";
import { PageHero, Kicker } from "../components/ui-kit";
import { COMPANY } from "../lib/data";

export default function Contact() {
  const phoneTel = `tel:${COMPANY.phone.replace(/\s/g, "")}`;
  const mailTo = `mailto:${COMPANY.email}`;
  const whatsapp = `https://wa.me/${COMPANY.phoneDigits}`;
  const mapsQuery = encodeURIComponent(`${COMPANY.address.line1}, ${COMPANY.address.line2}, ${COMPANY.address.line3}`);

  const actions = [
    { label: "Call", icon: Phone, href: phoneTel, testid: "contact-call-btn" },
    { label: "Email", icon: Mail, href: mailTo, testid: "contact-email-btn" },
    { label: "WhatsApp", icon: MessageCircle, href: whatsapp, testid: "contact-whatsapp-btn" },
  ];

  return (
    <div data-testid="contact-page">
      <PageMeta
        title="Contact — CA Global Ventures"
        description="Contact CA Global Ventures in Södertälje, Sweden. Phone +46 793 368 095, email info.caglobalventures@gmail.com. Send us a message and we'll be in touch."
      />
      <PageHero
        kicker="Contact Us"
        title="We'd love to hear from you."
        subtitle="Whether it's an inquiry, a partnership idea, or a simple hello — reach out and we'll respond as soon as we can."
      />

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <Kicker>Get in touch</Kicker>
            <h2 className="font-display mt-4 text-2xl font-bold text-[#0A2540] md:text-3xl">Contact details</h2>

            <div className="mt-8 space-y-4">
              <a href={phoneTel} className="flex items-start gap-4 rounded-2xl border border-[#E4E9F2] bg-white p-5 transition-colors duration-300 hover:border-[#1D4ED8]" data-testid="contact-phone">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                <div><div className="text-xs uppercase tracking-wider text-[#5B6B84]">Phone</div><div className="font-display font-bold text-[#0A2540]">{COMPANY.phone}</div></div>
              </a>
              <a href={mailTo} className="flex items-start gap-4 rounded-2xl border border-[#E4E9F2] bg-white p-5 transition-colors duration-300 hover:border-[#1D4ED8]" data-testid="contact-email">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                <div><div className="text-xs uppercase tracking-wider text-[#5B6B84]">Email</div><div className="font-display font-bold text-[#0A2540] break-all">{COMPANY.email}</div></div>
              </a>
              <div className="flex items-start gap-4 rounded-2xl border border-[#E4E9F2] bg-white p-5" data-testid="contact-address">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#5B6B84]">Address</div>
                  <div className="font-display font-bold text-[#0A2540]">{COMPANY.address.line1}</div>
                  <div className="text-sm text-[#5B6B84]">{COMPANY.address.line2}</div>
                  <div className="text-sm text-[#5B6B84]">{COMPANY.address.line3}</div>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {actions.map((a) => (
                <a
                  key={a.label}
                  href={a.href}
                  target={a.label === "WhatsApp" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex flex-col items-center gap-2 rounded-2xl bg-[#1D4ED8] px-3 py-4 font-display text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#1E40AF] active:scale-[0.98]"
                  data-testid={a.testid}
                >
                  <a.icon className="h-5 w-5" /> {a.label}
                </a>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#E4E9F2] bg-[#F5F8FC] p-5">
              <Clock className="h-5 w-5 shrink-0 text-[#1D4ED8]" />
              <p className="text-sm text-[#5B6B84]">We aim to reply to every message personally, across time zones.</p>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E4E9F2]" data-testid="contact-map">
              <iframe
                title="CA Global Ventures location"
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${mapsQuery}&output=embed`}
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-[#E4E9F2] bg-white p-8 card-shadow md:p-10">
              <h3 className="font-display text-2xl font-bold text-[#0A2540]">Send us a message</h3>
              <p className="mt-2 text-sm text-[#5B6B84]">Fields marked * are required.</p>
              <div className="mt-8"><LeadForm /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
