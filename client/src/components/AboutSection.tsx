import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Heart, Sun, Moon } from "lucide-react";
import defaultYogaImage from "@assets/stock_images/yoga_meditation_peac_79cb9c1b.jpg";
import { useContent } from "./ContentProvider";
import { EditableText } from "./EditableText";
import { EditableImage } from "./EditableImage";

const valueIcons = [Leaf, Heart, Sun, Moon];

export function AboutSection() {
  const { content, updateContent } = useContent();

  const updateAbout = (field: string, value: string) => {
    if (!content) return;
    updateContent({
      about: { ...content.about, [field]: value },
    });
  };

  const updateParagraph = (index: number, value: string) => {
    if (!content?.about?.paragraphs) return;
    const newParagraphs = [...content.about.paragraphs];
    newParagraphs[index] = value;
    updateContent({
      about: { ...content.about, paragraphs: newParagraphs },
    });
  };

  const updateValue = (index: number, field: string, value: string) => {
    if (!content?.about?.values) return;
    const newValues = [...content.about.values];
    newValues[index] = { ...newValues[index], [field]: value };
    updateContent({
      about: { ...content.about, values: newValues },
    });
  };

  return (
    <section id="sobre" className="py-20 md:py-28 bg-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <EditableImage
                src={content?.about.image || defaultYogaImage}
                alt="Práctica de yoga en Inhara"
                className="rounded-lg shadow-xl w-full object-cover aspect-[4/3]"
                onImageChange={(newPath) => updateAbout("image", newPath)}
              />
              <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-lg shadow-lg max-w-[200px]">
                <p className="font-serif text-2xl font-light mb-1">
                  <EditableText
                    value={content?.about.communityCount || "88+"}
                    onChange={(v) => updateAbout("communityCount", v)}
                  />
                </p>
                <p className="text-muted-foreground text-sm">
                  <EditableText
                    value={content?.about.communityLabel || "Miembros activos en nuestra comunidad"}
                    onChange={(v) => updateAbout("communityLabel", v)}
                    as="span"
                  />
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-6"
              data-testid="text-about-title"
            >
              <EditableText
                value={content?.about.title || "Sobre Inhara"}
                onChange={(v) => updateAbout("title", v)}
              />
            </h2>
            {(content?.about.paragraphs || []).map((paragraph, index) => (
              <p key={index} className="text-muted-foreground text-lg mb-6 leading-relaxed">
                <EditableText
                  value={paragraph}
                  onChange={(v) => updateParagraph(index, v)}
                  as="span"
                  multiline
                />
              </p>
            ))}

            <div className="grid sm:grid-cols-2 gap-6">
              {(content?.about.values || []).map((value, index) => {
                const Icon = valueIcons[index] || Leaf;
                return (
                  <Card key={index} className="border-0 shadow-sm" data-testid={`card-value-${index}`}>
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-2.5 rounded-lg flex-shrink-0">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium text-sm mb-1">
                            <EditableText
                              value={value.title}
                              onChange={(v) => updateValue(index, "title", v)}
                            />
                          </h4>
                          <p className="text-muted-foreground text-xs leading-relaxed">
                            <EditableText
                              value={value.description}
                              onChange={(v) => updateValue(index, "description", v)}
                              as="span"
                            />
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
