import { pgTable, text, serial, timestamp, numeric, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const customOrdersTable = pgTable("custom_orders", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  size: text("size").notNull(),
  flavor: text("flavor").notNull(),
  frosting: text("frosting").notNull(),
  filling: text("filling").notNull(),
  decorationType: text("decoration_type"),
  customDescription: text("custom_description"),
  inspirationImageUrl: text("inspiration_image_url"),
  pickupDate: date("pickup_date", { mode: "string" }).notNull(),
  pickupTime: text("pickup_time").notNull(),
  status: text("status").notNull().default("pending"),
  estimatedPrice: numeric("estimated_price", { precision: 10, scale: 2 }),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertCustomOrderSchema = createInsertSchema(customOrdersTable).omit({ id: true, createdAt: true });
export type InsertCustomOrder = z.infer<typeof insertCustomOrderSchema>;
export type CustomOrder = typeof customOrdersTable.$inferSelect;
