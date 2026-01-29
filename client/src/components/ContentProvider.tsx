import { createContext, useContext, type ReactNode } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useAdmin } from "./AdminProvider";
import { useToast } from "@/hooks/use-toast";
import type { ContentData } from "@shared/schema";

interface ContentContextType {
  content: ContentData | null;
  isLoading: boolean;
  updateContent: (updates: Partial<ContentData>) => void;
  saveContent: () => Promise<void>;
  hasChanges: boolean;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

const defaultContent: ContentData = {
  hero: {
    title1: "Encuentra tu",
    title2: "Equilibrio Interior",
    subtitle: "En Inhara, te guiamos en un viaje de autodescubrimiento a través del yoga. Clases presenciales y online para regular tu sistema nervioso, encontrar estabilidad y reconectar contigo mismo.",
    buttonReserve: "Reservar una Clase",
    buttonOnline: "Clases Online",
  },
  services: {
    title: "Nuestros Servicios",
    subtitle: "Descubre las diferentes formas en que podemos acompañarte en tu práctica",
    items: [
      { title: "Clases Presenciales", description: "Sesiones grupales e individuales en nuestro estudio." },
      { title: "Clases Online", description: "Practica desde cualquier lugar con nuestras clases." },
      { title: "Meditación Guiada", description: "Sesiones de meditación y respiración consciente." },
    ],
  },
  reservation: {
    title: "Reserva tu Clase",
    subtitle: "Reserva fácilmente a través de nuestra app",
    description: "Descarga la app Safe Gym Studio para reservar tus clases presenciales.",
    buttonIos: "App Store",
    buttonAndroid: "Google Play",
    appStoreUrl: "https://apps.apple.com/es/app/safe-gym-studio/id1670788529",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.safegym.safegym3",
    features: [
      { title: "Reserva Fácil", description: "Elige el día y hora" },
      { title: "Horarios Flexibles", description: "Clases mañana, tarde y noche" },
      { title: "Grupos Reducidos", description: "Atención personalizada" },
    ],
    steps: ["Descarga la app", "Busca Inhara Yoga Studio", "Elige tu clase"],
  },
  online: {
    title: "Clases Online",
    subtitle: "Practica yoga desde cualquier lugar",
    featuredTitle: "Clases Destacadas",
    classPreviews: [
      { title: "Práctica de torsiones", duration: "30 min", level: "Intermedio", isLocked: true },
      { title: "Energía en movimiento", duration: "45 min", level: "Todos", isLocked: true },
      { title: "Equilibrio y estabilidad", duration: "35 min", level: "Principiante", isLocked: true },
      { title: "Regular tu sistema nervioso", duration: "28 min", level: "Todos", isLocked: false },
    ],
    patreonTitle: "Membresía Premium",
    patreonDescription: "Accede a más de 88 clases grabadas y contenido exclusivo.",
    patreonPrice: "$30/mes",
    patreonButton: "Unirse en Patreon",
    patreonUrl: "https://www.patreon.com/InharaYogaStudio",
    patreonFeatures: ["Nuevas clases cada semana", "Meditaciones guiadas", "Todos los niveles", "Comunidad 88+"],
    freeTitle: "Clases Gratuitas",
    freeDescription: "Comienza con nuestras clases gratuitas en Luna Dhixaby Yoga.",
    freeButton: "Ver Clases Gratis",
    freeUrl: "https://www.lunadhixabyoga.com/",
  },
  about: {
    title: "Sobre Inhara",
    paragraphs: [
      "Inhara nace de la pasión por compartir los beneficios transformadores del yoga.",
      "Nuestro enfoque integra diferentes estilos de yoga con técnicas de respiración y meditación.",
      "Ya sea que busques flexibilidad, fuerza, calma mental o conexión espiritual, encontrarás tu camino.",
    ],
    communityCount: "88+",
    communityLabel: "Miembros activos en nuestra comunidad",
    values: [
      { title: "Conexión Natural", description: "Reconectamos con nuestro cuerpo" },
      { title: "Atención Personalizada", description: "Grupos reducidos" },
      { title: "Equilibrio", description: "Balance entre fuerza y flexibilidad" },
      { title: "Paz Interior", description: "Espacio seguro para transformación" },
    ],
  },
  contact: {
    instagram: "@inharayogastudio",
    instagramUrl: "https://instagram.com/inharayogastudio",
    email: "info@inharayoga.com",
    location: "Ciudad de México",
    copyright: "Inhara Yoga Studio. Todos los derechos reservados.",
  },
};

export function ContentProvider({ children }: { children: ReactNode }) {
  const { token } = useAdmin();
  const { toast } = useToast();

  const { data: content, isLoading } = useQuery<ContentData>({
    queryKey: ["/api/content"],
  });

  const saveMutation = useMutation({
    mutationFn: async (newContent: ContentData) => {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newContent),
      });
      if (!res.ok) throw new Error("Failed to save");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content"] });
      toast({
        title: "Guardado",
        description: "Los cambios se han guardado correctamente.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudieron guardar los cambios.",
        variant: "destructive",
      });
    },
  });

  const updateContent = (updates: Partial<ContentData>) => {
    const currentContent = content || defaultContent;
    const newContent = { ...currentContent, ...updates };
    queryClient.setQueryData(["/api/content"], newContent);
  };

  const saveContent = async () => {
    const currentContent = content || defaultContent;
    await saveMutation.mutateAsync(currentContent);
  };

  return (
    <ContentContext.Provider
      value={{
        content: content || defaultContent,
        isLoading,
        updateContent,
        saveContent,
        hasChanges: false,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used within a ContentProvider");
  }
  return context;
}
