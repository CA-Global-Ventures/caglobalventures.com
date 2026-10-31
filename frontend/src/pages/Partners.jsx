import PageMeta from "../components/PageMeta";
import PartnersSection from "../components/PartnersSection";
import { PageHero } from "../components/ui-kit";

export default function Partners() {
  return (
    <div data-testid="partners-page">
      <PageMeta
        title="Partners — CA Global Ventures"
        description="CA Global Ventures is building a network of trusted partners across Europe and Asia. Interested in working with us? Get in touch."
      />
      <PageHero
        kicker="Partners"
        title="Building a network of trusted partners."
        subtitle="We collaborate with reliable partners across Europe and Asia. If you'd like to work with us, we'd love to hear from you."
      />
      <PartnersSection />
    </div>
  );
}
