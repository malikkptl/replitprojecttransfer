import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, loyaltyCardsTable } from "@workspace/db";
import { CheckLoyaltyCardBody, AddLoyaltyStampParams } from "@workspace/api-zod";

const router: IRouter = Router();

const STAMPS_PER_FREE_ITEM = 10;

router.post("/loyalty/check", async (req, res): Promise<void> => {
  const parsed = CheckLoyaltyCardBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request", details: parsed.error.issues });
    return;
  }
  const { phone, name } = parsed.data;

  const existing = await db
    .select()
    .from(loyaltyCardsTable)
    .where(eq(loyaltyCardsTable.phone, phone))
    .limit(1);

  if (existing.length > 0) {
    res.json(existing[0]);
    return;
  }

  const [created] = await db
    .insert(loyaltyCardsTable)
    .values({ phone, name })
    .returning();

  res.status(200).json(created);
});

router.post("/loyalty/:phone/stamp", async (req, res): Promise<void> => {
  const parsed = AddLoyaltyStampParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid params" });
    return;
  }
  const { phone } = parsed.data;

  const existing = await db
    .select()
    .from(loyaltyCardsTable)
    .where(eq(loyaltyCardsTable.phone, phone))
    .limit(1);

  if (existing.length === 0) {
    res.status(404).json({ error: "Loyalty card not found" });
    return;
  }

  const card = existing[0];
  const newStamps = card.stamps + 1;
  const completedSets = Math.floor(newStamps / STAMPS_PER_FREE_ITEM);
  const remainderStamps = newStamps % STAMPS_PER_FREE_ITEM;
  const newFreeItems = card.freeItemsEarned + completedSets;

  const [updated] = await db
    .update(loyaltyCardsTable)
    .set({
      stamps: remainderStamps,
      freeItemsEarned: newFreeItems,
      updatedAt: sql`NOW()`,
    })
    .where(eq(loyaltyCardsTable.phone, phone))
    .returning();

  res.json(updated);
});

export default router;
