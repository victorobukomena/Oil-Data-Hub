import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.news.list.path, async (req, res) => {
    try {
      const newsItems = await storage.getNews();
      res.json(newsItems);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.news.get.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
      }
      const newsItem = await storage.getNewsItem(id);
      if (!newsItem) {
        return res.status(404).json({ message: "News item not found" });
      }
      res.json(newsItem);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Seed data
  seedDatabase().catch(console.error);

  return httpServer;
}

async function seedDatabase() {
  const existingNews = await storage.getNews();
  if (existingNews.length === 0) {
    await storage.createNewsItem({
      title: "National Oil Company Discovers New Offshore Reserves",
      content: "In a landmark achievement for our exploration division, we have confirmed the discovery of significant new reserves in the deepwater offshore block. This discovery is expected to boost our production capacity by 15% over the next decade, ensuring energy security and driving economic growth.",
      date: new Date(),
      published: true
    });
    
    await storage.createNewsItem({
      title: "Commitment to Net Zero by 2050 Announced",
      content: "As part of our ongoing sustainability initiatives, the National Oil Company is proud to announce a comprehensive roadmap to achieve net-zero carbon emissions by 2050. This ambitious plan includes massive investments in renewable energy, carbon capture technologies, and efficiency improvements across all operations.",
      date: new Date(Date.now() - 86400000 * 5), // 5 days ago
      published: true
    });
    
    await storage.createNewsItem({
      title: "Q3 Financial Results Exceed Expectations",
      content: "The company reported record earnings for the third quarter, driven by operational efficiencies and stable global energy markets. A significant portion of these profits will be reinvested into green energy projects and local community development programs.",
      date: new Date(Date.now() - 86400000 * 15), // 15 days ago
      published: true
    });
  }
}
