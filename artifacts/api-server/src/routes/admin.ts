import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, ordersTable, customOrdersTable, productsTable, orderItemsTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/admin/stats", async (_req, res): Promise<void> => {
  const today = new Date().toISOString().split("T")[0];

  const [orderStats] = await db
    .select({
      total: sql<number>`count(*)::int`,
      pending: sql<number>`count(*) filter (where status = 'pending')::int`,
      todayCount: sql<number>`count(*) filter (where date(created_at) = ${today}::date)::int`,
      totalRevenue: sql<number>`coalesce(sum(total::numeric), 0)`,
    })
    .from(ordersTable);

  const [customStats] = await db
    .select({
      total: sql<number>`count(*)::int`,
      pending: sql<number>`count(*) filter (where status = 'pending')::int`,
    })
    .from(customOrdersTable);

  const [productCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(productsTable);

  const recentOrders = await db
    .select()
    .from(ordersTable)
    .orderBy(ordersTable.createdAt)
    .limit(5);

  const recentOrdersWithItems = await Promise.all(
    recentOrders.map(async (o) => {
      const items = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, o.id));
      return {
        ...o,
        total: Number(o.total),
        createdAt: o.createdAt.toISOString(),
        items: items.map(i => ({ ...i, price: Number(i.price) })),
      };
    })
  );

  res.json({
    totalOrders: orderStats?.total ?? 0,
    pendingOrders: orderStats?.pending ?? 0,
    totalCustomOrders: customStats?.total ?? 0,
    pendingCustomOrders: customStats?.pending ?? 0,
    totalRevenue: Number(orderStats?.totalRevenue ?? 0),
    todayOrders: orderStats?.todayCount ?? 0,
    totalProducts: productCount?.count ?? 0,
    recentOrders: recentOrdersWithItems,
  });
});

export default router;
