import { db } from "./db";
import {
  messages,
  news,
  type InsertMessage,
  type Message,
  type InsertNewsItem,
  type NewsItem
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createMessage(msg: InsertMessage): Promise<Message>;
  getNews(): Promise<NewsItem[]>;
  getNewsItem(id: number): Promise<NewsItem | undefined>;
  createNewsItem(item: InsertNewsItem): Promise<NewsItem>;
}

export class DatabaseStorage implements IStorage {
  async createMessage(msg: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(msg).returning();
    return message;
  }

  async getNews(): Promise<NewsItem[]> {
    return await db.select().from(news).where(eq(news.published, true));
  }

  async getNewsItem(id: number): Promise<NewsItem | undefined> {
    const [item] = await db.select().from(news).where(eq(news.id, id));
    return item;
  }

  async createNewsItem(item: InsertNewsItem): Promise<NewsItem> {
    const [newItem] = await db.insert(news).values(item).returning();
    return newItem;
  }
}

export const storage = new DatabaseStorage();
