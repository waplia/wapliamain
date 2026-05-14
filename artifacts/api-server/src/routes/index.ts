import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adminRouter from "./admin";
import leadsRouter from "./leads";
import siteConfigRouter from "./site-config";
import publicBlogsRouter from "./blogs";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/admin", adminRouter);
router.use("/leads", leadsRouter);
router.use("/site-config", siteConfigRouter);
router.use("/blogs", publicBlogsRouter);

export default router;
