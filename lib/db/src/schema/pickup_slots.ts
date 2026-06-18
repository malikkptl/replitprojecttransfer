import { pgTable, text, serial, timestamp, boolean, integer, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const pickupSlotsTable = pgTable("pickup_slots", {
  id: serial("id").primaryKey(),
  date: date("date", { mode: "string" }).notNull(),
  time: text("time").notNull(),
  maxOrders: integer("max_orders").notNull().default(5),
  currentOrders: integer("current_orders").notNull().default(0),
  isBlocked: boolean("is_blocked").notNull().default(false),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertPickupSlotSchema = createInsertSchema(pickupSlotsTable).omit({ id: true, createdAt: true, currentOrders: true });
export type InsertPickupSlot = z.infer<typeof insertPickupSlotSchema>;
export type PickupSlot = typeof pickupSlotsTable.$inferSelect;
