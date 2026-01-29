import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import logoImage from "@assets/3_1766961940185.png";

const quickLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Clases Online", href: "#online" },
  { label: "Sobre Nosotros", href: "#sobre" },
];

const externalLinks = [
  { label: "Patreon", href: "https://www.patreon.com/InharaYogaStudio" },
  { label: "Clases Gratis", href: "https://www.lunadhixabyoga.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio" },
  { label: "App Store", href: "https://apps.apple.com/es/app/safe-gym-studio/id1670788529" },
  { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.safegym.safegym3&hl=es_MX&gl=US" },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="bg-card pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-1">
            <img
              src={logoImage}
              alt="Inhara Yoga Studio"
              className="h-12 w-auto mb-4"
            />
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Encuentra tu equilibrio interior a través del yoga. 
              Clases presenciales y online para todos los niveles.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="outline" asChild>
                <a
                  href="https://www.instagram.com/inhara_yogastudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              </Button>
              <Button size="icon" variant="outline" asChild>
                <a href="mailto:contacto@inhara.com" data-testid="link-email">
                  <Mail className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4 text-sm uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground text-sm hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4 text-sm uppercase tracking-wider">
              Recursos
            </h4>
            <ul className="space-y-3">
              {externalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground text-sm hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4 text-sm uppercase tracking-wider">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">
                  Estudio de Yoga Inhara
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">
                  Contáctanos por Instagram
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:contacto@inhara.com"
                  className="text-muted-foreground text-sm hover:text-foreground transition-colors"
                >
                  contacto@inhara.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm text-center sm:text-left">
            &copy; {currentYear} Inhara Yoga Studio. Todos los derechos reservados.
          </p>
          <p className="text-muted-foreground text-xs">
            Hecho con amor para tu bienestar
          </p>
        </div>
      </div>
    </footer>
  );
}
