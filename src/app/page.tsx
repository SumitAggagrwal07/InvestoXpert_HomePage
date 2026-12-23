import {
  AWARDS,
  CITIES,
  EVENTS,
  FAQS,
  FEATURED_PROJECTS,
  MARKET_INSIGHTS,
  OFFICE_LOCATIONS,
  PILLARS,
  PROCESS_STEPS,
  STATS,
  TESTIMONIALS,
  VALUES,
} from "@/data/homepage";
import { HeroSection } from "@/components/HeroSection";
import { PartnerStrip } from "@/components/PartnerStrip";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ExploreCities } from "@/components/ExploreCities";
import { MarketInsightsCarousel } from "@/components/MarketInsightsCarousel";
import { AwardsAndPillars } from "@/components/AwardsAndPillars";
import { PresenceAndStats } from "@/components/PresenceAndStats";
import { TestimonialsAndEvents } from "@/components/TestimonialsAndEvents";
import { ProcessAndValues } from "@/components/ProcessAndValues";
import { FaqAndFooter } from "@/components/FaqAndFooter";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white">
      <HeroSection />
      <PartnerStrip />
      <FeaturedProjects projects={FEATURED_PROJECTS} />
      <ExploreCities cities={CITIES} />
      <MarketInsightsCarousel insights={MARKET_INSIGHTS} />
      <AwardsAndPillars awards={AWARDS} pillars={PILLARS} />
      <PresenceAndStats offices={OFFICE_LOCATIONS} stats={STATS} />
      <TestimonialsAndEvents
        testimonials={TESTIMONIALS}
        events={EVENTS}
      />
      <ProcessAndValues steps={PROCESS_STEPS} values={VALUES} />
      <FaqAndFooter faqs={FAQS} />
    </main>
  );
}
