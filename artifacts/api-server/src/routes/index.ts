import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import categoriesRouter from "./categories";
import ordersRouter from "./orders";
import customOrdersRouter from "./custom_orders";
import galleryRouter from "./gallery";
import pickupSlotsRouter from "./pickup_slots";
import adminRouter from "./admin";
import storageRouter from "./storage";
import loyaltyRouter from "./loyalty";

const router: IRouter = Router();

router.use(healthRouter);
router.use(productsRouter);
router.use(categoriesRouter);
router.use(ordersRouter);
router.use(customOrdersRouter);
router.use(galleryRouter);
router.use(pickupSlotsRouter);
router.use(adminRouter);
router.use(storageRouter);
router.use(loyaltyRouter);

export default router;
