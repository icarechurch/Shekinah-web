import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { FeaturesSection } from "./sections/features-section";
import { FinalCtaSection } from "./sections/final-cta-section";
import { HeroSection } from "./sections/hero-section";
import { MissionSection } from "./sections/mission-section";
import { OpenSourceSection } from "./sections/open-source-section";
import { PerformanceSection } from "./sections/performance-section";
import { ProductPreview } from "./sections/product-preview";
import { ScriptureSection } from "./sections/scripture-section";
import { WorkflowSection } from "./sections/workflow-section";

export function LandingPage() {
  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <SiteHeader />
      <HeroSection />
      <ProductPreview />
      <ScriptureSection />
      <PerformanceSection />
      <MissionSection />
      <FeaturesSection />
      <WorkflowSection />
      <OpenSourceSection />
      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}
