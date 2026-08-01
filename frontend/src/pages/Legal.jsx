import { useState } from "react";
import PageMeta from "../components/PageMeta";
import { PageHero } from "../components/ui-kit";
import { COMPANY } from "../lib/data";

const SECTIONS = [
  {
    id: "terms",
    title: "Terms & Conditions",
    body: [
      "These Terms govern your use of the CA Ventures website and services. By engaging our wholesale, import/export, photography, or driving instruction services you agree to these Terms.",
      "Quotes are indicative until confirmed in writing. Orders are subject to availability, applicable duties, and agreed Incoterms. Payment terms are stated on each proposal or invoice.",
      "CA Ventures is a sole trader (enskild näringsverksamhet) registered in Sweden. Nothing on this site constitutes a binding offer until a written agreement is executed.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    body: [
      "We process personal data in accordance with the EU General Data Protection Regulation (GDPR). We collect only the data needed to respond to enquiries, provide quotes, and deliver services.",
      "Data you submit via our forms (name, company, country, email, phone, message) is used solely to respond to your request and is never sold to third parties.",
      "You have the right to access, correct, or request deletion of your personal data. Contact us at " + COMPANY.email + " to exercise these rights.",
    ],
  },
  {
    id: "cookies",
    title: "Cookie Policy",
    body: [
      "We use essential cookies to run the site and optional analytics cookies to understand traffic. You control non-essential cookies via the consent banner.",
      "Essential cookies cannot be disabled as they are required for core functionality. Analytics cookies are only set with your consent.",
      "You can change your cookie preferences at any time by clearing your browser's local storage for this site.",
    ],
  },
  {
    id: "refund",
    title: "Return & Refund Policy",
    body: [
      "For wholesale and perishable goods (including seafood), returns are governed by the specific terms of each order due to cold-chain and food-safety requirements.",
      "Photography services are delivered per an agreed brief; revisions are handled per the project scope. Driving instruction lessons may be rescheduled with reasonable notice.",
      "Where a refund applies, it is processed to the original payment method within a reasonable period after agreement.",
    ],
  },
];

export default function Legal() {
  const [active, setActive] = useState("terms");
  const section = SECTIONS.find((s) => s.id === active);

  return (
    <div data-testid="legal-page">
      <PageMeta title="Legal — CA Ventures" description="Terms & Conditions, Privacy Policy, Cookie Policy, and Return/Refund Policy for CA Ventures — GDPR aligned." />
      <PageHero kicker="Legal" title="Terms, privacy & policies." subtitle="Transparency matters. Here's how we operate, protect your data, and handle returns." />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-[260px_1fr]">
          <div className="flex flex-col gap-2 md:sticky md:top-28 md:self-start" data-testid="legal-tabs">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`rounded-sm border px-5 py-3 text-left font-display text-sm font-bold uppercase tracking-wider transition-colors duration-300 ${
                  active === s.id ? "border-[#C5A059] bg-[#C5A059] text-[#0A1128]" : "border-[#1F2C4E] text-[#A0AABF] hover:border-[#C5A059] hover:text-white"
                }`}
                data-testid={`legal-tab-${s.id}`}
              >
                {s.title}
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-[#1F2C4E] bg-[#111A38] p-8 md:p-12" data-testid="legal-content">
            <h2 className="font-display text-3xl font-bold text-white">{section.title}</h2>
            <p className="mt-2 text-sm text-[#A0AABF]">Last updated: June 2026</p>
            <div className="mt-8 space-y-5 leading-relaxed text-[#A0AABF]">
              {section.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="mt-10 border-t border-[#1F2C4E] pt-6 text-sm text-[#A0AABF]">
              {COMPANY.legalName} · Org.nr {COMPANY.orgNumber} · {COMPANY.address}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
