import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import studioBackground from "@assets/DSC_0510_1766962999223.jpg";
import { useContent } from "./ContentProvider";
import { EditableText } from "./EditableText";

export function HeroSection() {
  const { content, updateContent } = useContent();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const updateHero = (field: string, value: string) => {
    if (!content) return;
    updateContent({
      hero: { ...content.hero, [field]: value },
    });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${studioBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/50" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight"
          data-testid="text-hero-title"
        >
          <EditableText
            value={content?.hero.title1 || "Encuentra tu"}
            onChange={(v) => updateHero("title1", v)}
            className="text-white"
          />
          <span className="block mt-2">
            <EditableText
              value={content?.hero.title2 || "Equilibrio Interior"}
              onChange={(v) => updateHero("title2", v)}
              className="text-white"
            />
          </span>
        </h1>

        <div
          className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed"
          data-testid="text-hero-subtitle"
        >
          <EditableText
            value={content?.hero.subtitle || ""}
            onChange={(v) => updateHero("subtitle", v)}
            className="text-white/90"
            as="p"
            multiline
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="px-8 py-6 text-base bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30"
            onClick={() => scrollToSection("#reservar")}
            data-testid="button-hero-reserve"
          >
            {content?.hero.buttonReserve || "Reservar una Clase"}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-8 py-6 text-base bg-transparent backdrop-blur-md border-white/40 text-white hover:bg-white/10"
            onClick={() => scrollToSection("#online")}
            data-testid="button-hero-online"
          >
            {content?.hero.buttonOnline || "Clases Online"}
          </Button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("#servicios")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors animate-bounce"
        data-testid="button-scroll-down"
      >
        <ArrowDown className="h-8 w-8" />
      </button>
    </section>
  );
}
