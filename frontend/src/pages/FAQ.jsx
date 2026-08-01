import PageMeta from "../components/PageMeta";
import { Reveal } from "../components/Reveal";
import { PageHero, GoldButton } from "../components/ui-kit";
import { FAQS, IMG } from "../lib/data";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "../components/ui/accordion";

export default function FAQ() {
  return (
    <div data-testid="faq-page">
      <PageMeta title="FAQ — CA Ventures" description="Answers to common questions about CA Ventures' wholesale, import/export, photography, and driving instruction services." />
      <PageHero
        kicker="FAQ"
        title="Questions, answered."
        subtitle="Everything you might want to know before working with us. Can't find it here? Just ask."
        image={IMG.warehouse}
      />

      <section className="mx-auto max-w-3xl px-5 py-24 md:py-32">
        <Reveal>
          <Accordion type="single" collapsible className="w-full" data-testid="faq-accordion">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-[#1F2C4E]">
                <AccordionTrigger className="font-display py-6 text-left text-lg font-bold text-white hover:text-[#C5A059] hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base text-[#A0AABF]">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        <Reveal className="mt-16 flex flex-col items-center gap-5 rounded-lg border border-[#1F2C4E] bg-[#111A38] p-10 text-center">
          <h3 className="font-display text-2xl font-bold text-white">Still have a question?</h3>
          <p className="text-[#A0AABF]">Our team is happy to help across time zones.</p>
          <GoldButton to="/contact">Contact us</GoldButton>
        </Reveal>
      </section>
    </div>
  );
}
