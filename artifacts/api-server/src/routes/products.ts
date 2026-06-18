import { Router, type IRouter } from "express";
import { eq, and, type SQL } from "drizzle-orm";
import { db, productsTable, categoriesTable } from "@workspace/db";
import {
  CreateProductBody,
  UpdateProductBody,
  GetProductParams,
  UpdateProductParams,
  DeleteProductParams,
  ListProductsQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/products/featured", async (_req, res): Promise<void> => {
  const products = await db
    .select({
      id: productsTable.id,
      name: productsTable.name,
      description: productsTable.description,
      price: productsTable.price,
      categoryId: productsTable.categoryId,
      categoryName: categoriesTable.name,
      imageUrl: productsTable.imageUrl,
      isGlutenFree: productsTable.isGlutenFree,
      isVegan: productsTable.isVegan,
      isNutFree: productsTable.isNutFree,
      inStock: productsTable.inStock,
      featured: productsTable.featured,
      allergens: productsTable.allergens,
      ingredients: productsTable.ingredients,
      createdAt: productsTable.createdAt,
    })
    .from(productsTable)
    .leftJoin(categoriesTable, eq(productsTable.categoryId, categoriesTable.id))
    .where(and(eq(productsTable.featured, true), eq(productsTable.inStock, true)));
  res.json(products.map(p => ({ ...p, price: Number(p.price), createdAt: p.createdAt.toISOString() })));
});

router.get("/products", async (req, res): Promise<void> => {
  const parsed = ListProductsQueryParams.safeParse(req.query);
  const q = parsed.success ? parsed.data : {};

  const conditions: SQL[] = [];
  if (q.category) conditions.push(eq(categoriesTable.slug, q.category));
  if (q.glutenFree === "true") conditions.push(eq(productsTable.isGlutenFree, true));
  if (q.vegan === "true") conditions.push(eq(productsTable.isVegan, true));
  if (q.nutFree === "true") conditions.push(eq(productsTable.isNutFree, true));
  if (q.featured === "true") conditions.push(eq(productsTable.featured, true));

  const products = await db
    .select({
      id: productsTable.id,
      name: productsTable.name,
      description: productsTable.description,
      price: productsTable.price,
      categoryId: productsTable.categoryId,
      categoryName: categoriesTable.name,
      imageUrl: productsTable.imageUrl,
      isGlutenFree: productsTable.isGlutenFree,
      isVegan: productsTable.isVegan,
      isNutFree: productsTable.isNutFree,
      inStock: productsTable.inStock,
      featured: productsTable.featured,
      allergens: productsTable.allergens,
      ingredients: productsTable.ingredients,
      createdAt: productsTable.createdAt,
    })
    .from(productsTable)
    .leftJoin(categoriesTable, eq(productsTable.categoryId, categoriesTable.id))
    .where(conditions.length > 0 ? and(...conditions) : undefined);

  res.json(products.map(p => ({ ...p, price: Number(p.price), createdAt: p.createdAt.toISOString() })));
});

router.get("/products/:id", async (req, res): Promise<void> => {
  const params = GetProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [product] = await db
    .select({
      id: productsTable.id,
      name: productsTable.name,
      description: productsTable.description,
      price: productsTable.price,
      categoryId: productsTable.categoryId,
      categoryName: categoriesTable.name,
      imageUrl: productsTable.imageUrl,
      isGlutenFree: productsTable.isGlutenFree,
      isVegan: productsTable.isVegan,
      isNutFree: productsTable.isNutFree,
      inStock: productsTable.inStock,
      featured: productsTable.featured,
      allergens: productsTable.allergens,
      ingredients: productsTable.ingredients,
      createdAt: productsTable.createdAt,
    })
    .from(productsTable)
    .leftJoin(categoriesTable, eq(productsTable.categoryId, categoriesTable.id))
    .where(eq(productsTable.id, params.data.id));

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json({ ...product, price: Number(product.price), createdAt: product.createdAt.toISOString() });
});

router.post("/products", async (req, res): Promise<void> => {
  const parsed = CreateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { price, ...rest } = parsed.data;
  const [product] = await db
    .insert(productsTable)
    .values({ ...rest, price: String(price) })
    .returning();

  res.status(201).json({ ...product, price: Number(product.price), categoryName: null, createdAt: product.createdAt.toISOString() });
});

router.patch("/products/:id", async (req, res): Promise<void> => {
  const params = UpdateProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { price, ...rest } = parsed.data;
  const updateData = price !== undefined ? { ...rest, price: String(price) } : rest;

  const [product] = await db
    .update(productsTable)
    .set(updateData)
    .where(eq(productsTable.id, params.data.id))
    .returning();

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json({ ...product, price: Number(product.price), categoryName: null, createdAt: product.createdAt.toISOString() });
});

router.delete("/products/:id", async (req, res): Promise<void> => {
  const params = DeleteProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  await db.delete(productsTable).where(eq(productsTable.id, params.data.id));
  res.sendStatus(204);
});

export default router;
