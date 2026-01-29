import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contentSchema } from "@shared/schema";
import crypto from "crypto";
import { registerObjectStorageRoutes } from "./replit_integrations/object_storage";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "inhara2024";
const TOKEN_SECRET = process.env.SESSION_SECRET || "inhara-default-secret-key-change-in-production";

const validTokens = new Set<string>();

function generateToken(): string {
  const payload = `admin:${Date.now()}:${crypto.randomBytes(16).toString("hex")}`;
  const signature = crypto.createHmac("sha256", TOKEN_SECRET).update(payload).digest("hex");
  const token = Buffer.from(`${payload}:${signature}`).toString("base64");
  validTokens.add(token);
  return token;
}

function verifyToken(token: string): boolean {
  if (!validTokens.has(token)) return false;
  
  try {
    const decoded = Buffer.from(token, "base64").toString();
    const parts = decoded.split(":");
    if (parts.length < 4) return false;
    
    const signature = parts.pop();
    const payload = parts.join(":");
    const expectedSignature = crypto.createHmac("sha256", TOKEN_SECRET).update(payload).digest("hex");
    
    return signature === expectedSignature;
  } catch {
    return false;
  }
}

function invalidateToken(token: string): void {
  validTokens.delete(token);
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  registerObjectStorageRoutes(app);
  
  app.get("/api/content", async (req, res) => {
    try {
      const content = await storage.getContent();
      res.json(content);
    } catch (error) {
      console.error("Error fetching content:", error);
      res.status(500).json({ error: "Failed to fetch content" });
    }
  });

  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
      const token = generateToken();
      res.json({ success: true, token });
    } else {
      res.status(401).json({ error: "Contraseña incorrecta" });
    }
  });

  app.post("/api/admin/logout", (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.slice(7);
      invalidateToken(token);
    }
    res.json({ success: true });
  });

  app.post("/api/admin/content", async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "No autorizado" });
      }

      const token = authHeader.slice(7);
      if (!verifyToken(token)) {
        return res.status(401).json({ error: "Token inválido o expirado" });
      }

      const parsed = contentSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Contenido inválido", details: parsed.error });
      }

      await storage.saveContent(parsed.data);
      res.json({ success: true });
    } catch (error) {
      console.error("Error saving content:", error);
      res.status(500).json({ error: "Failed to save content" });
    }
  });

  return httpServer;
}
