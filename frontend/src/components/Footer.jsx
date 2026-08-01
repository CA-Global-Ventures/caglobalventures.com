import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Linkedin, Instagram, Facebook, ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { COMPANY } from "../lib/data";
import { subscribeNewsletter } from "../lib/api";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await subscribeNewsletter(email);
      toast.success("You're in! Your 10% first-order discount is on its way.");
      setEmail("");
    } catch (err) {
      if (err?.response?.status === 409) toast.info("You're already subscribed.");
      else toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="border-t border-[#1F2C4E] bg-[#0A1128]" data-testid="footer">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <span className="font-display text-2xl font-extrabold tracking-tight">
              CA<span className="text-[#C5A059]">.</span>Ventures
            </span>
            <p className="font-editorial mt-4 max-w-xs text-lg italic text-[#A0AABF]">
              "{COMPANY.tagline}"
            </p>
            <div className="mt-6 flex gap-3">
              {[["linkedin", Linkedin], ["instagram", Instagram], ["facebook", Facebook]].map(([k, Icon]) => (
                <a
                  key={k}
                  href={COMPANY.socials[k]}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#1F2C4E] text-[#A0AABF] transition-colors duration-300 hover:border-[#C5A059] hover:text-[#C5A059]"
                  data-testid={`social-${k}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs uppercase tracking-[0.2em] text-[#C5A059]">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm text-[#A0AABF]">
              {[["/about", "About"], ["/services", "Services"], ["/import-export", "Import / Export"], ["/locations", "Locations"], ["/gallery", "Gallery"]].map(([to, l]) => (
                <li key={to}><Link to={to} className="transition-colors hover:text-white">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs uppercase tracking-[0.2em] text-[#C5A059]">Company</h4>
            <ul className="mt-5 space-y-3 text-sm text-[#A0AABF]">
              {[["/blog", "Insights"], ["/testimonials", "Testimonials"], ["/faq", "FAQ"], ["/quote", "Get a Quote"], ["/legal", "Legal"]].map(([to, l]) => (
                <li key={to}><Link to={to} className="transition-colors hover:text-white">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs uppercase tracking-[0.2em] text-[#C5A059]">Newsletter</h4>
            <p className="mt-5 text-sm text-[#A0AABF]">Join for market insights and <span className="text-white">10% off your first bulk order.</span></p>
            <form onSubmit={subscribe} className="mt-4 flex" data-testid="footer-newsletter-form">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full rounded-l-sm border border-[#1F2C4E] bg-[#111A38] px-4 py-3 text-sm text-white outline-none placeholder:text-[#5b6a8c] focus:border-[#C5A059]"
                data-testid="footer-newsletter-input"
              />
              <button
                type="submit"
                disabled={loading}
                className="flex items-center rounded-r-sm bg-[#C5A059] px-4 text-[#0A1128] transition-colors hover:bg-[#D4AF37] disabled:opacity-60"
                data-testid="footer-newsletter-submit"
              >
                <ArrowUpRight className="h-5 w-5" />
              </button>
            </form>
            <div className="mt-6 space-y-2 text-xs text-[#A0AABF]">
              <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-[#C5A059]" /> {COMPANY.address}</p>
              <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-[#C5A059]" /> {COMPANY.phone}</p>
              <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-[#C5A059]" /> {COMPANY.email}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-[#1F2C4E] pt-8 text-xs text-[#5b6a8c] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {COMPANY.name}. Registered in {COMPANY.country}. Org.nr {COMPANY.orgNumber} · VAT {COMPANY.vat}</p>
          <div className="flex gap-5">
            <Link to="/legal" className="hover:text-white">Terms</Link>
            <Link to="/legal" className="hover:text-white">Privacy</Link>
            <Link to="/legal" className="hover:text-white">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
