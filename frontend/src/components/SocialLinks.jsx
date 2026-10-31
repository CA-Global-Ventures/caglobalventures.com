import { Instagram, Facebook, Linkedin } from "lucide-react";
import { COMPANY } from "../lib/data";

// variant: "light" => dark icons for light backgrounds (navbar)
//          "dark"  => light icons for dark backgrounds (footer)
export default function SocialLinks({ variant = "light", className = "" }) {
  const activeCls =
    variant === "dark"
      ? "border-white/15 text-[#A7B6CC] hover:border-white hover:text-white"
      : "border-[#E4E9F2] text-[#5B6B84] hover:border-[#1D4ED8] hover:text-[#1D4ED8]";
  const disabledCls =
    variant === "dark" ? "border-white/10 text-[#A7B6CC]" : "border-[#E4E9F2] text-[#5B6B84]";

  const items = [
    { key: "instagram", Icon: Instagram, href: COMPANY.socials.instagram, label: "Instagram" },
    { key: "facebook", Icon: Facebook, href: COMPANY.socials.facebook, label: "Facebook" },
    { key: "linkedin", Icon: Linkedin, href: COMPANY.socials.linkedin, label: "LinkedIn" },
  ];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {items.map(({ key, Icon, href, label }) =>
        href ? (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noreferrer"
            title={label}
            aria-label={label}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300 ${activeCls}`}
            data-testid={`social-${key}`}
          >
            <Icon className="h-4 w-4" />
          </a>
        ) : (
          <span
            key={key}
            title="Coming Soon"
            aria-label={`${label} — Coming Soon`}
            aria-disabled="true"
            className={`flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full border opacity-40 ${disabledCls}`}
            data-testid={`social-${key}-soon`}
          >
            <Icon className="h-4 w-4" />
          </span>
        )
      )}
    </div>
  );
}
