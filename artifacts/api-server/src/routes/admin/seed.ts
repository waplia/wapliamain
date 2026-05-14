import { Router, type IRouter } from "express";
import { seedCms } from "../../lib/seed";
import { requireSuperAdmin } from "../../lib/auth";

const router: IRouter = Router();

// Re-seeding can rewrite hundreds of rows; restrict to super-admin.
router.use(requireSuperAdmin);

router.post("/cms", async (_req, res) => {
  try {
    const result = await seedCms();
    res.json({ ok: true, result });
  } catch (err) {
    res.status(500).json({ error: "seed_failed", message: (err as Error).message });
  }
});

export default router;
