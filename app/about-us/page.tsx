import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { AboutHeroSection } from "@/sections/about-us/AboutHeroSection";
import { AboutValuesSection } from "@/sections/about-us/AboutValuesSection";
import { AboutStatsSection } from "@/sections/about-us/AboutStatsSection";
import { AboutCtaSection } from "@/sections/about-us/AboutCtaSection";

export const metadata = {
  title: "About Us | SK Event Hire Melbourne",
  description:
    "Learn about SK Event Hire, our Melbourne team, our commitment to quality commercial event equipment, and venue-aware event logistics.",
};

export default function AboutUsPage() {
  return (
    <div className="public-site">
      <PublicHeader active="About" />
      <main className="public-main min-h-screen overflow-hidden bg-white">
        <AboutHeroSection />
        <AboutValuesSection />
        <AboutStatsSection />
        <AboutCtaSection />
      </main>
      <PublicFooter />
    </div>
  );
}
