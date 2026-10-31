import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Fish, CalendarHeart, Users, Briefcase, Car, Camera, Check, ChevronDown } from "lucide-react";
import { Kicker, PrimaryButton } from "./ui-kit";

const ICONS = { Fish, CalendarHeart, Users, Briefcase, Car, Camera };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function DetailBody({ detail }) {
  if (!detail) return null;
  if (detail.type === "chips") {
    return (
      <div>
        <div className="flex flex-wrap gap-2">
          {detail.items.map((i) => (
            <span key={i} className="rounded-full border border-[#E4E9F2] bg-white px-3 py-1.5 text-sm text-[#0A2540]">{i}</span>
          ))}
        </div>
        {detail.note && <p className="mt-4 text-sm font-semibold text-[#1D4ED8]">{detail.note}</p>}
      </div>
    );
  }
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2">
      {detail.items.map((i) => (
        <li key={i} className="flex items-start gap-2.5">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF0FE] text-[#1D4ED8]">
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          <span className="text-sm text-[#0A2540]">{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ServiceCategory({ category }) {
  const { id, title, audience, intro, button, tiles } = category;
  const hasDetail = tiles.some((t) => t.detail);
  const [active, setActive] = useState(0);

  return (
    <section id={id} className="scroll-mt-28" data-testid={`service-category-${id}`}>
      <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
        <div>
          <Kicker>{title}</Kicker>
          {audience && (
            <span className="ml-0 mt-3 inline-block rounded-full bg-[#EAF0FE] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">{audience}</span>
          )}
          <p className="mt-4 leading-relaxed text-[#5B6B84]">{intro}</p>
          <PrimaryButton to={button.to} className="mt-6">{button.label}</PrimaryButton>
        </div>

        <div>
          {!hasDetail ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {tiles.map((t) => {
                const Icon = ICONS[t.icon];
                return (
                  <div key={t.title} className="rounded-2xl border border-[#E4E9F2] bg-white p-6 card-shadow" data-testid={`service-tile-${slug(t.title)}`}>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#1D4ED8]">{Icon && <Icon className="h-5 w-5" strokeWidth={1.7} />}</div>
                    <h3 className="font-display mt-4 font-bold text-[#0A2540]">{t.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5B6B84]">{t.line}</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <>
              {/* Desktop: tabs */}
              <div className="hidden md:block">
                <div className="grid grid-cols-3 gap-3">
                  {tiles.map((t, i) => {
                    const Icon = ICONS[t.icon];
                    const on = active === i;
                    return (
                      <button
                        key={t.title}
                        onClick={() => setActive(i)}
                        className={`rounded-2xl border p-4 text-left transition-[border-color,box-shadow] duration-300 ${on ? "border-[#1D4ED8] bg-white card-shadow" : "border-[#E4E9F2] bg-white hover:border-[#1D4ED8]"}`}
                        data-testid={`service-tile-${slug(t.title)}`}
                      >
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${on ? "bg-[#1D4ED8] text-white" : "bg-[#EAF0FE] text-[#1D4ED8]"}`}>{Icon && <Icon className="h-5 w-5" strokeWidth={1.7} />}</div>
                        <h3 className="font-display mt-3 text-sm font-bold text-[#0A2540]">{t.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#5B6B84]">{t.line}</p>
                      </button>
                    );
                  })}
                </div>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mt-4 rounded-2xl border border-[#E4E9F2] bg-[#F5F8FC] p-6"
                  data-testid={`service-detail-${id}`}
                >
                  <DetailBody detail={tiles[active].detail} />
                </motion.div>
              </div>

              {/* Mobile: accordion */}
              <div className="flex flex-col gap-3 md:hidden">
                {tiles.map((t, i) => {
                  const Icon = ICONS[t.icon];
                  const on = active === i;
                  return (
                    <div key={t.title} className="overflow-hidden rounded-2xl border border-[#E4E9F2] bg-white" data-testid={`service-tile-m-${slug(t.title)}`}>
                      <button onClick={() => setActive(on ? -1 : i)} className="flex w-full items-center gap-3 p-4 text-left">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#1D4ED8]">{Icon && <Icon className="h-5 w-5" strokeWidth={1.7} />}</div>
                        <div className="flex-1">
                          <h3 className="font-display text-sm font-bold text-[#0A2540]">{t.title}</h3>
                          <p className="text-xs text-[#5B6B84]">{t.line}</p>
                        </div>
                        <ChevronDown className={`h-5 w-5 shrink-0 text-[#5B6B84] transition-transform duration-300 ${on ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                            <div className="border-t border-[#E4E9F2] bg-[#F5F8FC] p-4"><DetailBody detail={t.detail} /></div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
