import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const loyaltyCardsTable = pgTable("loyalty_cards", {
  id: serial("id").primaryKey(),
  phone: text("phone").notNull().unique(),
  name: text("name").notNull(),
  stamps: integer("stamps").notNull().default(0),
  freeItemsEarned: integer("free_items_earned").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertLoyaltyCardSchema = createInsertSchema(loyaltyCardsTable).omit({
  id: true,
  stamps: true,
  freeItemsEarned: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertLoyaltyCard = z.infer<typeof insertLoyaltyCardSchema>;
export type LoyaltyCard = typeof loyaltyCardsTable.$inferSelect;
