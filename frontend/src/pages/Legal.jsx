import { useState } from "react";
import PageMeta from "../components/PageMeta";
import { PageHero } from "../components/ui-kit";
import { COMPANY } from "../lib/data";

const SECTIONS = [
  {
    id: "terms",
    title: "Terms & Conditions",
    body: [
      "Welcome to CA Global Ventures AB. By using this website you agree to these terms. We are a newly established company based in Sweden, and the information on this site is provided in good faith to introduce our company and services.",
      "Any enquiry submitted through this website does not create a binding contract. Services and arrangements are agreed separately in writing on a case-by-case basis.",
      "We may update these terms as our company grows. The latest version will always be available on this page.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    body: [
      "We respect your privacy and handle personal data in line with the EU General Data Protection Regulation (GDPR). We only collect the information you choose to share with us via our contact form.",
      "The details you provide (name, company, country, email, phone, and message) are used solely to respond to your enquiry. We never sell your data to third parties.",
      "You have the right to access, correct, or request deletion of your personal data. Contact us at " + COMPANY.email + " to make a request.",
    ],
  },
  {
    id: "cookies",
    title: "Cookie Policy",
    body: [
      "We use essential cookies to make the site work, and optional analytics cookies only with your consent via the cookie banner.",
      "Essential cookies cannot be switched off as they are required for basic functionality. You can change your preference at any time by clearing this site's local storage.",
    ],
  },
];

export default function Legal() {
  const [active, setActive] = useState("terms");
  const section = SECTIONS.find((s) => s.id === active);

  return (
    <div data-testid="legal-page">
      <PageMeta title="Privacy & Terms — CA Global Ventures" description="Terms & Conditions, Privacy Policy, and Cookie Policy for CA Global Ventures — GDPR aligned." />
      <PageHero kicker="Legal" title="Privacy & terms." subtitle="How we operate and how we protect your information." />

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 md:grid-cols-[240px_1fr]">
          <div className="flex flex-col gap-2 md:sticky md:top-28 md:self-start" data-testid="legal-tabs">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`rounded-full border px-5 py-3 text-left font-display text-sm font-semibold transition-colors duration-300 ${
                  active === s.id ? "border-[#1D4ED8] bg-[#1D4ED8] text-white" : "border-[#E4E9F2] text-[#5B6B84] hover:border-[#1D4ED8] hover:text-[#0A2540]"
                }`}
                data-testid={`legal-tab-${s.id}`}
              >
                {s.title}
              </button>
            ))}
          </div>

          <div className="rounded-3xl border border-[#E4E9F2] bg-white p-8 card-shadow md:p-12" data-testid="legal-content">
            <h2 className="font-display text-2xl font-bold text-[#0A2540] md:text-3xl">{section.title}</h2>
            <p className="mt-2 text-sm text-[#5B6B84]">Last updated: June 2026</p>
            <div className="mt-8 space-y-5 leading-relaxed text-[#5B6B84]">
              {section.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="mt-10 border-t border-[#E4E9F2] pt-6 text-sm text-[#5B6B84]">
              {COMPANY.name} · {COMPANY.address.line1}, {COMPANY.address.line2}, {COMPANY.address.line3}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
