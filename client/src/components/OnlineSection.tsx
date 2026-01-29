import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Lock, Star, Clock, Sparkles } from "lucide-react";
import { useContent } from "./ContentProvider";
import { EditableText } from "./EditableText";

export function OnlineSection() {
  const { content, updateContent } = useContent();

  const updateOnline = (field: string, value: string) => {
    if (!content) return;
    updateContent({
      online: { ...content.online, [field]: value },
    });
  };

  const updateClassPreview = (index: number, field: string, value: string | boolean) => {
    if (!content?.online?.classPreviews) return;
    const newPreviews = [...content.online.classPreviews];
    newPreviews[index] = { ...newPreviews[index], [field]: value };
    updateContent({
      online: { ...content.online, classPreviews: newPreviews },
    });
  };

  const updatePatreonFeature = (index: number, value: string) => {
    if (!content?.online?.patreonFeatures) return;
    const newFeatures = [...content.online.patreonFeatures];
    newFeatures[index] = value;
    updateContent({
      online: { ...content.online, patreonFeatures: newFeatures },
    });
  };

  return (
    <section id="online" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Sparkles className="h-3 w-3 mr-1" />
            Practica desde casa
          </Badge>
          <h2
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-4"
            data-testid="text-online-title"
          >
            <EditableText
              value={content?.online.title || "Clases Online"}
              onChange={(v) => updateOnline("title", v)}
            />
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            <EditableText
              value={content?.online.subtitle || ""}
              onChange={(v) => updateOnline("subtitle", v)}
              as="span"
            />
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <h3 className="font-serif text-2xl mb-6">
              <EditableText
                value={content?.online.featuredTitle || "Clases Destacadas"}
                onChange={(v) => updateOnline("featuredTitle", v)}
              />
            </h3>
            <div className="space-y-4">
              {(content?.online.classPreviews || []).map((classItem, index) => (
                <Card
                  key={index}
                  className="group overflow-visible"
                  data-testid={`card-class-${index}`}
                >
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="relative h-16 w-16 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                      {classItem.isLocked ? (
                        <Lock className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <Play className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate" data-testid={`text-class-title-${index}`}>
                        <EditableText
                          value={classItem.title}
                          onChange={(v) => updateClassPreview(index, "title", v)}
                        />
                      </h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <EditableText
                            value={classItem.duration}
                            onChange={(v) => updateClassPreview(index, "duration", v)}
                          />
                        </span>
                        <Badge variant="outline" className="text-xs">
                          <EditableText
                            value={classItem.level}
                            onChange={(v) => updateClassPreview(index, "level", v)}
                          />
                        </Badge>
                      </div>
                    </div>
                    {!classItem.isLocked && (
                      <Badge className="flex-shrink-0">
                        <Star className="h-3 w-3 mr-1" />
                        Gratis
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                    <Lock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium mb-1">
                      <EditableText
                        value={content?.online.patreonTitle || "Membresía Premium"}
                        onChange={(v) => updateOnline("patreonTitle", v)}
                      />
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      <EditableText
                        value={content?.online.patreonDescription || ""}
                        onChange={(v) => updateOnline("patreonDescription", v)}
                        as="span"
                      />
                    </p>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {(content?.online.patreonFeatures || []).map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-sm">
                      <div className="h-5 w-5 bg-primary/20 rounded-full flex items-center justify-center">
                        <Star className="h-3 w-3 text-primary" />
                      </div>
                      <EditableText
                        value={feature}
                        onChange={(v) => updatePatreonFeature(index, v)}
                      />
                    </li>
                  ))}
                </ul>

                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-bold">
                    <EditableText
                      value={content?.online.patreonPrice || "$30/mes"}
                      onChange={(v) => updateOnline("patreonPrice", v)}
                    />
                  </span>
                </div>

                <Button className="w-full" size="lg" asChild>
                  <a
                    href={content?.online.patreonUrl || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-patreon"
                  >
                    <EditableText
                      value={content?.online.patreonButton || "Unirse a Patreon"}
                      onChange={(v) => updateOnline("patreonButton", v)}
                    />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-dashed">
              <CardContent className="p-6 text-center">
                <Sparkles className="h-8 w-8 text-primary mx-auto mb-4" />
                <h4 className="font-medium mb-2">
                  <EditableText
                    value={content?.online.freeTitle || "Clases Gratuitas"}
                    onChange={(v) => updateOnline("freeTitle", v)}
                  />
                </h4>
                <p className="text-muted-foreground text-sm mb-4">
                  <EditableText
                    value={content?.online.freeDescription || ""}
                    onChange={(v) => updateOnline("freeDescription", v)}
                    as="span"
                  />
                </p>
                <Button variant="outline" asChild>
                  <a
                    href={content?.online.freeUrl || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-free-classes"
                  >
                    <EditableText
                      value={content?.online.freeButton || "Ver Clases Gratis"}
                      onChange={(v) => updateOnline("freeButton", v)}
                    />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
