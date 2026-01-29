import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Video, Heart } from "lucide-react";
import yogaStudioImage from "@assets/stock_images/yoga_meditation_peac_ef8e6e3a.jpg";
import onlineYogaImage from "@assets/stock_images/yoga_meditation_peac_8b4326e1.jpg";
import meditationImage from "@assets/stock_images/yoga_meditation_peac_79cb9c1b.jpg";
import { useContent } from "./ContentProvider";
import { EditableText } from "./EditableText";

const serviceIcons = [Calendar, Video, Heart];
const serviceImages = [yogaStudioImage, onlineYogaImage, meditationImage];
const serviceCtas = ["Reservar", "Explorar", "Descubrir"];
const serviceHrefs = ["#reservar", "#online", "#online"];

export function ServicesSection() {
  const { content, updateContent } = useContent();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const updateServices = (field: string, value: string) => {
    if (!content) return;
    updateContent({
      services: { ...content.services, [field]: value },
    });
  };

  const updateServiceItem = (index: number, field: string, value: string) => {
    if (!content?.services?.items) return;
    const newItems = [...content.services.items];
    newItems[index] = { ...newItems[index], [field]: value };
    updateContent({
      services: { ...content.services, items: newItems },
    });
  };

  return (
    <section id="servicios" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-4"
            data-testid="text-services-title"
          >
            <EditableText
              value={content?.services.title || "Nuestros Servicios"}
              onChange={(v) => updateServices("title", v)}
            />
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            <EditableText
              value={content?.services.subtitle || ""}
              onChange={(v) => updateServices("subtitle", v)}
              as="span"
            />
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(content?.services.items || []).map((service, index) => {
            const Icon = serviceIcons[index] || Calendar;
            return (
              <Card
                key={index}
                className="group overflow-hidden border-0 shadow-lg"
                data-testid={`card-service-${index}`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={serviceImages[index]}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-full">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3
                    className="font-serif text-xl font-medium mb-3"
                    data-testid={`text-service-title-${index}`}
                  >
                    <EditableText
                      value={service.title}
                      onChange={(v) => updateServiceItem(index, "title", v)}
                    />
                  </h3>
                  <p className="text-muted-foreground mb-5 leading-relaxed">
                    <EditableText
                      value={service.description}
                      onChange={(v) => updateServiceItem(index, "description", v)}
                      as="span"
                      multiline
                    />
                  </p>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => scrollToSection(serviceHrefs[index])}
                    data-testid={`button-service-${index}`}
                  >
                    {serviceCtas[index]}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
