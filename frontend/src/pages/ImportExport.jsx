import { Ship, FileCheck, Globe2, ShieldCheck, Boxes, Plane } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { PageHero, Kicker, GoldButton } from "../components/ui-kit";
import { IMG, REGIONS, COMPANY } from "../lib/data";

const CAPABILITIES = [
  { icon: Ship, t: "Sea Freight", d: "FCL and LCL ocean freight across major global corridors." },
  { icon: Plane, t: "Air & Road", d: "Time-critical air freight and reliable European road haulage." },
  { icon: FileCheck, t: "Customs Clearance", d: "Import/export documentation and clearance handled end-to-end." },
  { icon: ShieldCheck, t: "EU Compliance", d: "VAT and EORI handling aligned with current EU trade regulations." },
  { icon: Boxes, t: "Warehousing", d: "Bonded and ambient storage with cold-chain options." },
  { icon: Globe2, t: "Incoterms Advisory", d: "Guidance on Incoterms, insurance, and risk allocation." },
];

const COMPLIANCE = [
  { label: "VAT Number", value: COMPANY.vat },
  { label: "EORI Number", value: COMPANY.eori },
  { label: "Org. Number", value: COMPANY.orgNumber },
  { label: "Registered", value: COMPANY.country },
];

export default function ImportExport() {
  return (
    <div data-testid="import-export-page">
      <PageMeta title="Import & Export — CA Ventures" description="Cross-border trade facilitation: sea/air/road freight, customs clearance, EU compliance (VAT/EORI), warehousing, and Incoterms advisory." />
      <PageHero
        kicker="Import & Export"
        title="Move goods across borders with total confidence."
        subtitle="We coordinate freight, customs, and compliance so your consignments arrive on time, in full, and fully documented."
        image={IMG.heroShip}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Reveal className="mb-14">
          <Kicker>Capabilities</Kicker>
          <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-white md:text-5xl">End-to-end logistics.</h2>
        </Reveal>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c) => (
            <StaggerItem key={c.t} className="group rounded-lg border border-[#1F2C4E] bg-[#111A38] p-8 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-[#C5A059]">
              <c.icon className="h-8 w-8 text-[#C5A059]" strokeWidth={1.4} />
              <h3 className="font-display mt-5 text-xl font-bold text-white">{c.t}</h3>
              <p className="mt-2 text-sm text-[#A0AABF]">{c.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="border-y border-[#1F2C4E] bg-[#111A38]">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <Reveal className="mb-14">
            <Kicker>Regions served</Kicker>
            <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-white md:text-5xl">Countries & corridors.</h2>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((r) => (
              <StaggerItem key={r.name} className="rounded-lg border border-[#1F2C4E] bg-[#0A1128] p-6">
                <div className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${r.primary ? "bg-[#C5A059]" : "bg-[#A0AABF]"}`} />
                  <h3 className="font-display text-lg font-bold text-white">{r.name}</h3>
                </div>
                <p className="mt-2 text-sm text-[#C5A059]">{r.city}</p>
                <p className="text-sm text-[#A0AABF]">{r.note}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Reveal className="mb-14">
          <Kicker>Certifications & compliance</Kicker>
          <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-white md:text-5xl">Trade credentials.</h2>
          <p className="mt-4 max-w-2xl text-[#A0AABF]">We operate in line with EU trade regulations. VAT and EORI registration are in progress and will be published here on completion.</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMPLIANCE.map((c) => (
            <div key={c.label} className="rounded-lg border border-[#1F2C4E] p-6">
              <div className="text-xs uppercase tracking-wider text-[#A0AABF]">{c.label}</div>
              <div className="font-display mt-2 text-lg font-bold text-white">{c.value}</div>
            </div>
          ))}
        </div>
        <Reveal className="mt-16"><GoldButton to="/quote">Request a shipping quote</GoldButton></Reveal>
      </section>
    </div>
  );
}
