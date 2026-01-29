import { users, siteContent, type User, type InsertUser, type SiteContent, type ContentData } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getContent(): Promise<ContentData | null>;
  saveContent(content: ContentData): Promise<void>;
}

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
      {
        title: "Clases Presenciales",
        description: "Sesiones grupales e individuales en nuestro estudio, diseñadas para todos los niveles. Experimenta la energía de practicar en comunidad.",
      },
      {
        title: "Clases Online",
        description: "Practica desde cualquier lugar con nuestras clases en vivo y grabadas. Flexibilidad total para adaptar el yoga a tu rutina.",
      },
      {
        title: "Meditación Guiada",
        description: "Sesiones de meditación y respiración consciente para calmar la mente y cultivar la paz interior.",
      },
    ],
  },
  reservation: {
    title: "Reserva tu Clase",
    subtitle: "Reserva fácilmente a través de nuestra app",
    description: "Descarga la app Safe Gym Studio para reservar tus clases presenciales, ver horarios disponibles y gestionar tu membresía.",
    buttonIos: "App Store",
    buttonAndroid: "Google Play",
    appStoreUrl: "https://apps.apple.com/es/app/safe-gym-studio/id1670788529",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.safegym.safegym3&hl=es_MX&gl=US",
    features: [
      { title: "Reserva Fácil", description: "Elige el día y hora que mejor te convenga" },
      { title: "Horarios Flexibles", description: "Clases disponibles mañana, tarde y noche" },
      { title: "Grupos Reducidos", description: "Atención personalizada en cada sesión" },
    ],
    steps: [
      "Descarga la app en tu dispositivo",
      "Busca \"Inhara Yoga Studio\"",
      "Elige tu clase y confirma tu reserva",
    ],
  },
  online: {
    title: "Clases Online",
    subtitle: "Practica yoga desde cualquier lugar",
    featuredTitle: "Clases Destacadas",
    classPreviews: [
      { title: "Práctica de torsiones", duration: "30 min", level: "Intermedio", isLocked: true },
      { title: "Energía en movimiento", duration: "45 min", level: "Todos los niveles", isLocked: true },
      { title: "Equilibrio y estabilidad", duration: "35 min", level: "Principiante", isLocked: true },
      { title: "Regular tu sistema nervioso", duration: "28 min", level: "Todos los niveles", isLocked: false },
    ],
    patreonTitle: "Membresía Premium",
    patreonDescription: "Accede a más de 88 clases grabadas, contenido exclusivo y nuevas clases cada semana. Únete a nuestra comunidad de más de 88 miembros.",
    patreonPrice: "$30/mes",
    patreonButton: "Unirse en Patreon",
    patreonUrl: "https://www.patreon.com/InharaYogaStudio",
    patreonFeatures: [
      "Nuevas clases cada semana",
      "Meditaciones guiadas",
      "Prácticas para todos los niveles",
      "Comunidad de 88+ practicantes",
    ],
    freeTitle: "Clases Gratuitas",
    freeDescription: "Comienza tu práctica con nuestras clases gratuitas en Luna Dhixaby Yoga. Perfectas para principiantes.",
    freeButton: "Ver Clases Gratis",
    freeUrl: "https://www.lunadhixabyoga.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio",
  },
  about: {
    title: "Sobre Inhara",
    paragraphs: [
      "Inhara nace de la pasión por compartir los beneficios transformadores del yoga. Creemos que cada persona merece un espacio seguro para explorar su cuerpo, mente y espíritu.",
      "Nuestro enfoque integra diferentes estilos de yoga con técnicas de respiración y meditación, creando una experiencia holística que va más allá del ejercicio físico.",
      "Ya sea que busques flexibilidad, fuerza, calma mental o conexión espiritual, en Inhara encontrarás un camino adaptado a tus necesidades.",
    ],
    communityCount: "88+",
    communityLabel: "Miembros activos en nuestra comunidad",
    values: [
      { title: "Conexión Natural", description: "Reconectamos con nuestro cuerpo y la naturaleza a través del movimiento consciente." },
      { title: "Atención Personalizada", description: "Grupos reducidos para acompañarte en cada paso de tu práctica." },
      { title: "Equilibrio", description: "Buscamos el balance entre fuerza y flexibilidad, cuerpo y mente." },
      { title: "Paz Interior", description: "Creamos un espacio seguro para tu transformación personal." },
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

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getContent(): Promise<ContentData | null> {
    const [row] = await db.select().from(siteContent).where(eq(siteContent.sectionKey, "main"));
    if (row) {
      const saved = row.content as Partial<ContentData>;
      return {
        hero: { ...defaultContent.hero, ...(saved.hero || {}) },
        services: {
          ...defaultContent.services,
          ...(saved.services || {}),
          items: saved.services?.items || defaultContent.services.items,
        },
        reservation: {
          ...defaultContent.reservation,
          ...(saved.reservation || {}),
          features: saved.reservation?.features || defaultContent.reservation.features,
          steps: saved.reservation?.steps || defaultContent.reservation.steps,
        },
        online: {
          ...defaultContent.online,
          ...(saved.online || {}),
          classPreviews: saved.online?.classPreviews || defaultContent.online.classPreviews,
          patreonFeatures: saved.online?.patreonFeatures || defaultContent.online.patreonFeatures,
        },
        about: {
          ...defaultContent.about,
          ...(saved.about || {}),
          paragraphs: saved.about?.paragraphs || defaultContent.about.paragraphs,
          values: saved.about?.values || defaultContent.about.values,
        },
        contact: { ...defaultContent.contact, ...(saved.contact || {}) },
      };
    }
    return defaultContent;
  }

  async saveContent(content: ContentData): Promise<void> {
    const existing = await db.select().from(siteContent).where(eq(siteContent.sectionKey, "main"));
    if (existing.length > 0) {
      await db.update(siteContent).set({ content }).where(eq(siteContent.sectionKey, "main"));
    } else {
      await db.insert(siteContent).values({ sectionKey: "main", content });
    }
  }
}

export const storage = new DatabaseStorage();
