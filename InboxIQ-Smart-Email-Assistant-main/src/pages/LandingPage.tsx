import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { WhySection } from "@/components/WhySection";
import { Footer } from "@/components/Footer";
import { AuroraBackground } from "@/components/AuroraBackground";

/**
 * Main landing page for InboxIQ — premium AI SaaS design
 */
export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <AuroraBackground />
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <WhySection />
      </main>
      <Footer />
    </div>
  );
}
