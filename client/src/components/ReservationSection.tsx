import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Smartphone, Calendar, Clock, Users } from "lucide-react";
import { SiApple } from "react-icons/si";
import { FaGooglePlay } from "react-icons/fa";
import { useContent } from "./ContentProvider";
import { EditableText } from "./EditableText";

const featureIcons = [Calendar, Clock, Users];

export function ReservationSection() {
  const { content, updateContent } = useContent();

  const updateReservation = (field: string, value: string) => {
    if (!content) return;
    updateContent({
      reservation: { ...content.reservation, [field]: value },
    });
  };

  const updateFeature = (index: number, field: string, value: string) => {
    if (!content?.reservation?.features) return;
    const newFeatures = [...content.reservation.features];
    newFeatures[index] = { ...newFeatures[index], [field]: value };
    updateContent({
      reservation: { ...content.reservation, features: newFeatures },
    });
  };

  const updateStep = (index: number, value: string) => {
    if (!content?.reservation?.steps) return;
    const newSteps = [...content.reservation.steps];
    newSteps[index] = value;
    updateContent({
      reservation: { ...content.reservation, steps: newSteps },
    });
  };

  return (
    <section id="reservar" className="py-20 md:py-28 bg-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-6"
              data-testid="text-reservation-title"
            >
              <EditableText
                value={content?.reservation.title || "Reserva tu Clase"}
                onChange={(v) => updateReservation("title", v)}
              />
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              <EditableText
                value={content?.reservation.description || ""}
                onChange={(v) => updateReservation("description", v)}
                as="span"
                multiline
              />
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mb-10">
              {(content?.reservation.features || []).map((feature, index) => {
                const Icon = featureIcons[index] || Calendar;
                return (
                  <div key={index} className="flex flex-col items-start gap-3">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">
                        <EditableText
                          value={feature.title}
                          onChange={(v) => updateFeature(index, "title", v)}
                        />
                      </h4>
                      <p className="text-muted-foreground text-xs mt-1">
                        <EditableText
                          value={feature.description}
                          onChange={(v) => updateFeature(index, "description", v)}
                          as="span"
                        />
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="flex items-center gap-3 px-6"
                asChild
              >
                <a
                  href={content?.reservation.appStoreUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-app-store"
                >
                  <SiApple className="h-5 w-5" />
                  <div className="text-left">
                    <div className="text-xs opacity-80">Descargar en</div>
                    <div className="text-sm font-semibold">
                      <EditableText
                        value={content?.reservation.buttonIos || "App Store"}
                        onChange={(v) => updateReservation("buttonIos", v)}
                      />
                    </div>
                  </div>
                </a>
              </Button>

              <Button
                size="lg"
                variant="secondary"
                className="flex items-center gap-3 px-6"
                asChild
              >
                <a
                  href={content?.reservation.playStoreUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-play-store"
                >
                  <FaGooglePlay className="h-5 w-5" />
                  <div className="text-left">
                    <div className="text-xs opacity-80">Disponible en</div>
                    <div className="text-sm font-semibold">
                      <EditableText
                        value={content?.reservation.buttonAndroid || "Google Play"}
                        onChange={(v) => updateReservation("buttonAndroid", v)}
                      />
                    </div>
                  </div>
                </a>
              </Button>
            </div>
          </div>

          <div className="relative">
            <Card className="bg-card shadow-xl border-0">
              <CardContent className="p-8 md:p-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-primary/10 p-4 rounded-full">
                    <Smartphone className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium">Safe Gym Studio</h3>
                    <p className="text-muted-foreground text-sm">App de Reservas</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {(content?.reservation.steps || []).map((step, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-accent/50 rounded-lg">
                      <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <p className="text-sm">
                        <EditableText
                          value={step}
                          onChange={(v) => updateStep(index, v)}
                          as="span"
                        />
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
