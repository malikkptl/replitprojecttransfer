import { Router, type IRouter } from "express";
import { eq, and, type SQL } from "drizzle-orm";
import { db, customOrdersTable } from "@workspace/db";
import {
  CreateCustomOrderBody,
  GetCustomOrderParams,
  UpdateCustomOrderStatusParams,
  UpdateCustomOrderStatusBody,
  ListCustomOrdersQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

function serializeOrder(order: typeof customOrdersTable.$inferSelect) {
  return {
    ...order,
    estimatedPrice: order.estimatedPrice != null ? Number(order.estimatedPrice) : null,
    createdAt: order.createdAt.toISOString(),
  };
}

router.get("/custom-orders", async (req, res): Promise<void> => {
  const parsed = ListCustomOrdersQueryParams.safeParse(req.query);
  const conditions: SQL[] = [];
  if (parsed.success && parsed.data.status) {
    conditions.push(eq(customOrdersTable.status, parsed.data.status));
  }

  const orders = await db
    .select()
    .from(customOrdersTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(customOrdersTable.createdAt);

  res.json(orders.map(serializeOrder));
});

router.post("/custom-orders", async (req, res): Promise<void> => {
  const parsed = CreateCustomOrderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [order] = await db.insert(customOrdersTable).values(parsed.data).returning();
  res.status(201).json(serializeOrder(order));
});

router.get("/custom-orders/:id", async (req, res): Promise<void> => {
  const params = GetCustomOrderParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [order] = await db
    .select()
    .from(customOrdersTable)
    .where(eq(customOrdersTable.id, params.data.id));

  if (!order) {
    res.status(404).json({ error: "Custom order not found" });
    return;
  }

  res.json(serializeOrder(order));
});

router.patch("/custom-orders/:id/status", async (req, res): Promise<void> => {
  const params = UpdateCustomOrderStatusParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateCustomOrderStatusBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updateData: Record<string, unknown> = { status: parsed.data.status };
  if (parsed.data.adminNotes != null) updateData.adminNotes = parsed.data.adminNotes;
  if (parsed.data.estimatedPrice != null) updateData.estimatedPrice = String(parsed.data.estimatedPrice);

  const [order] = await db
    .update(customOrdersTable)
    .set(updateData)
    .where(eq(customOrdersTable.id, params.data.id))
    .returning();

  if (!order) {
    res.status(404).json({ error: "Custom order not found" });
    return;
  }

  res.json(serializeOrder(order));
});

export default router;
