import { Router, type IRouter } from "express";
import { requireAdmin, requireWriter } from "../../lib/auth";
import authRouter from "../auth";
import leadsRouter from "./leads";
import pagesRouter from "./pages";
import blogsRouter from "./blogs";
import seoRouter from "./seo";
import menusRouter from "./menus";
import settingsRouter from "./settings";
import testimonialsRouter from "./testimonials";
import faqsRouter from "./faqs";
import mediaRouter from "./media";
import usersRouter from "./users";
import crmRouter from "./crm";
import dashboardRouter from "./dashboard";
import cmsPagesRouter from "./cms-pages";
import blogTaxonomyRouter from "./blog-taxonomy";
import seedRouter from "./seed";
import revisionsRouter from "./revisions";
import sitemapRouter from "./sitemap";

const router: IRouter = Router();

router.use("/auth", authRouter);

// All other admin routes require auth; viewers are read-only.
router.use(requireAdmin);
router.use(requireWriter);
router.use("/dashboard", dashboardRouter);
router.use("/leads", leadsRouter);
router.use("/pages", pagesRouter);
router.use("/blogs", blogsRouter);
router.use("/seo", seoRouter);
router.use("/menus", menusRouter);
router.use("/settings", settingsRouter);
router.use("/testimonials", testimonialsRouter);
router.use("/faqs", faqsRouter);
router.use("/media", mediaRouter);
router.use("/users", usersRouter);
router.use("/crm", crmRouter);
router.use("/cms", cmsPagesRouter);
router.use("/blog-taxonomy", blogTaxonomyRouter);
router.use("/seed", seedRouter);
router.use("/revisions", revisionsRouter);
router.use("/sitemap", sitemapRouter);

export default router;
