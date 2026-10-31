import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { COMPANY } from "../lib/data";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-[#E4E9F2] bg-[#0A2540]" data-testid="footer">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1.3fr]">
          <div>
            <div className="inline-flex rounded-2xl bg-white p-3">
              <img src="/logo.png" alt="CA Global Ventures" className="h-16 w-auto" />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A7B6CC]">
              A newly established company based in Sweden, building global business connections through quality products and professional services.
            </p>
            <div className="mt-6">
              <SocialLinks variant="dark" />
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm text-[#A7B6CC]">
              {[["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/partners", "Partners"], ["/gallery", "Gallery"], ["/contact", "Contact"]].map(([to, l]) => (
                <li key={to}><Link to={to} className="transition-colors hover:text-white">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">Get in touch</h4>
            <ul className="mt-5 space-y-3 text-sm text-[#A7B6CC]">
              <li><a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 transition-colors hover:text-white"><Phone className="h-4 w-4 text-[#4C7DF0]" /> {COMPANY.phone}</a></li>
              <li><a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 transition-colors hover:text-white"><Mail className="h-4 w-4 text-[#4C7DF0]" /> {COMPANY.email}</a></li>
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4C7DF0]" /> <span>{COMPANY.address.line1}, {COMPANY.address.line2}, {COMPANY.address.line3}</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-[#7E90AD] md:flex-row md:items-center md:justify-between">
          <p>© 2026 CA Global Ventures. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/legal" className="transition-colors hover:text-white">Privacy & Terms</Link>
            <Link to="/admin" className="transition-colors hover:text-white">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
