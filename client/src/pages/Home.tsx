import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ReservationSection } from "@/components/ReservationSection";
import { OnlineSection } from "@/components/OnlineSection";
import { AboutSection } from "@/components/AboutSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <ServicesSection />
        <ReservationSection />
        <OnlineSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}
