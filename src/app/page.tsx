import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { VisionMissionSection } from "@/components/VisionMissionSection";
import { CoreValuesSection } from "@/components/CoreValuesSection";
import { ExpectationsSection } from "@/components/ExpectationsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <VisionMissionSection />
        <CoreValuesSection />
        <ExpectationsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
