import { Router, type IRouter } from "express";
import { eq, and, gte, lte, type SQL } from "drizzle-orm";
import { db, pickupSlotsTable } from "@workspace/db";
import {
  CreatePickupSlotBody,
  UpdatePickupSlotParams,
  UpdatePickupSlotBody,
  DeletePickupSlotParams,
  ListPickupSlotsQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/pickup-slots", async (req, res): Promise<void> => {
  const parsed = ListPickupSlotsQueryParams.safeParse(req.query);
  const conditions: SQL[] = [];
  if (parsed.success) {
    if (parsed.data.startDate) conditions.push(gte(pickupSlotsTable.date, parsed.data.startDate));
    if (parsed.data.endDate) conditions.push(lte(pickupSlotsTable.date, parsed.data.endDate));
  }

  const slots = await db
    .select()
    .from(pickupSlotsTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(pickupSlotsTable.date, pickupSlotsTable.time);

  res.json(slots);
});

router.post("/pickup-slots", async (req, res): Promise<void> => {
  const parsed = CreatePickupSlotBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [slot] = await db.insert(pickupSlotsTable).values(parsed.data).returning();
  res.status(201).json(slot);
});

router.patch("/pickup-slots/:id", async (req, res): Promise<void> => {
  const params = UpdatePickupSlotParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdatePickupSlotBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [slot] = await db
    .update(pickupSlotsTable)
    .set(parsed.data)
    .where(eq(pickupSlotsTable.id, params.data.id))
    .returning();

  if (!slot) {
    res.status(404).json({ error: "Pickup slot not found" });
    return;
  }

  res.json(slot);
});

router.delete("/pickup-slots/:id", async (req, res): Promise<void> => {
  const params = DeletePickupSlotParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  await db.delete(pickupSlotsTable).where(eq(pickupSlotsTable.id, params.data.id));
  res.sendStatus(204);
});

export default router;
