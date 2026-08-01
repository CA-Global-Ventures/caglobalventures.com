import { ArrowUpRight } from "lucide-react";
import PageMeta from "../components/PageMeta";
import { Stagger, StaggerItem, Reveal } from "../components/Reveal";
import { PageHero, Kicker } from "../components/ui-kit";
import { BLOG, IMG } from "../lib/data";

export default function Blog() {
  const [feature, ...rest] = BLOG;
  return (
    <div data-testid="blog-page">
      <PageMeta title="Insights & News — CA Ventures" description="Market updates, trade news, and insights on wholesale, import/export, logistics, and product photography from CA Ventures." />
      <PageHero
        kicker="Blog / News"
        title="Insights from the trade floor."
        subtitle="Market updates, compliance notes, and practical tips for wholesalers, importers, and brands."
        image={IMG.warehouse}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Reveal className="group mb-16 grid overflow-hidden rounded-lg border border-[#1F2C4E] transition-colors duration-500 hover:border-[#C5A059] md:grid-cols-2">
          <div className="relative h-64 overflow-hidden md:h-auto">
            <img src={feature.image} alt={feature.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-center gap-4 bg-[#111A38] p-8 md:p-12">
            <div className="flex items-center gap-3 text-xs uppercase tracking-wider">
              <span className="rounded-full bg-[#C5A059] px-3 py-1 text-[#0A1128]">{feature.tag}</span>
              <span className="text-[#A0AABF]">{feature.date} · {feature.read}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white md:text-4xl">{feature.title}</h2>
            <p className="text-[#A0AABF]">{feature.excerpt}</p>
            <span className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#C5A059]">Read article <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
          </div>
        </Reveal>

        <Kicker>More insights</Kicker>
        <Stagger className="mt-8 grid gap-4 md:grid-cols-2">
          {rest.map((p) => (
            <StaggerItem key={p.slug} className="group flex gap-6 rounded-lg border border-[#1F2C4E] bg-[#0A1128] p-5 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-[#C5A059]">
              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-md">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#C5A059]">{p.tag} · {p.date}</div>
                <h3 className="font-display mt-2 text-lg font-bold leading-snug text-white">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-[#A0AABF]">{p.excerpt}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </div>
  );
}
