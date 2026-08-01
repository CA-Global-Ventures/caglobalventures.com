import Marquee from "react-fast-marquee";
import { TRUST } from "../lib/data";
import { ShieldCheck } from "lucide-react";

export default function TrustMarquee() {
  return (
    <div className="border-y border-[#1F2C4E] bg-[#0A1128] py-5" data-testid="trust-marquee">
      <Marquee speed={38} gradient gradientColor="#0A1128" gradientWidth={120} autoFill>
        {TRUST.map((t, i) => (
          <div key={i} className="flex items-center gap-3 px-10 text-[#A0AABF]">
            <ShieldCheck className="h-4 w-4 text-[#C5A059]" strokeWidth={1.6} />
            <span className="font-display text-sm uppercase tracking-[0.18em]">{t}</span>
            <span className="ml-10 text-[#1F2C4E]">/</span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
