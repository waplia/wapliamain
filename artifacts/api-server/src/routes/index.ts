import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adminRouter from "./admin";
import leadsRouter from "./leads";
import siteConfigRouter from "./site-config";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/admin", adminRouter);
router.use("/leads", leadsRouter);
router.use("/site-config", siteConfigRouter);

export default router;
