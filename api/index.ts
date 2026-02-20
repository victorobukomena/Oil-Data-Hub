import express from "express";
import type { Request, Response } from "express";
import { z } from "zod";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { eq } from "drizzle-orm";
import {
  messages,
  news,
  insertMessageSchema,
} from "../shared/schema";

const { Pool } = pg;

let pool: pg.Pool | null = null;

function getPool() {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 1,
      idleTimeoutMillis: 10000,
    });
  }
  return pool;
}

function getDb() {
  return drizzle(getPool());
}

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.post("/api/messages", async (req: Request, res: Response) => {
  try {
    const db = getDb();
    const input = insertMessageSchema.parse(req.body);
    const [message] = await db.insert(messages).values(input).returning();
    res.status(201).json(message);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({
        message: err.errors[0].message,
        field: err.errors[0].path.join("."),
      });
    }
    console.error("Error creating message:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/api/news", async (_req: Request, res: Response) => {
  try {
    const db = getDb();
    const items = await db.select().from(news).where(eq(news.published, true));
    res.json(items);
  } catch (err) {
    console.error("Error fetching news:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/api/news/:id", async (req: Request, res: Response) => {
  try {
    const db = getDb();
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const [item] = await db.select().from(news).where(eq(news.id, id));
    if (!item) {
      return res.status(404).json({ message: "News item not found" });
    }
    res.json(item);
  } catch (err) {
    console.error("Error fetching news item:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default app;
