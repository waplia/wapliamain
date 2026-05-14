import { db, adminUsers, siteSettings, cmsPages, blogPosts, blogCategories, blogTags } from "@workspace/db";
import { eq } from "drizzle-orm";
import { hashPassword } from "./auth";
import { logger } from "./logger";
import { seedCms } from "./seed";

export async function bootstrap() {
  await migrateLegacyRoles();
  await ensureSuperAdmin();
  await ensureDefaultSettings();
  await maybeAutoSeedCms();
}

// On a brand-new database the cms_pages / blog_posts / categories / tags
// tables would be empty and the public site would silently fall back to
// the bundled static JSON only. Auto-seed once so the admin sees the full
// catalog the moment the API boots. Idempotent — `seedCms` is a no-op when
// the rows already exist (it only refreshes cached metadata).
async function maybeAutoSeedCms() {
  // Trigger auto-seed when ANY of cms_pages / blog_posts / taxonomy is empty,
  // so an editor who deletes one corpus (e.g. all blog posts) gets the
  // bundled fallback re-imported on next boot. seedCms is idempotent — it
  // never overwrites manual rows or non-empty bodies.
  const [[cmsRow], [blogRow], [catRow], [tagRow]] = await Promise.all([
    db.select({ id: cmsPages.id }).from(cmsPages).limit(1),
    db.select({ id: blogPosts.id }).from(blogPosts).limit(1),
    db.select({ id: blogCategories.id }).from(blogCategories).limit(1),
    db.select({ id: blogTags.id }).from(blogTags).limit(1),
  ]);
  if (cmsRow && blogRow && catRow && tagRow) {
    logger.info("CMS / blog / taxonomy already seeded; skipping auto-seed");
    return;
  }
  try {
    const result = await seedCms();
    logger.info({ result }, "Auto-seeded CMS / blog / taxonomy from imported/**");
  } catch (err) {
    logger.warn({ err }, "Auto-seed CMS failed (will retry on next boot)");
  }
}

// One-shot migration for any rows from the previous role naming
// (`super-admin` / `admin`) to the current model
// (`super_admin` / `editor`). Idempotent.
async function migrateLegacyRoles() {
  await db.update(adminUsers).set({ role: "super_admin" }).where(eq(adminUsers.role, "super-admin"));
  await db.update(adminUsers).set({ role: "editor" }).where(eq(adminUsers.role, "admin"));
}

async function ensureSuperAdmin() {
  const email = (process.env.ADMIN_BOOTSTRAP_EMAIL || "").toLowerCase();
  const password = process.env.ADMIN_BOOTSTRAP_PASSWORD || "";
  if (!email || !password) {
    logger.warn("ADMIN_BOOTSTRAP_EMAIL/PASSWORD not set — skipping super-admin seed");
    return;
  }
  // Bootstrap account is fully managed by env vars: we (re)sync the password,
  // role and active state on every boot so rotating ADMIN_BOOTSTRAP_PASSWORD
  // immediately takes effect. To stop overriding, unset the env vars after
  // first boot.
  const hash = await hashPassword(password);
  const [existing] = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  if (existing) {
    await db
      .update(adminUsers)
      .set({ passwordHash: hash, role: "super_admin", isActive: true, updatedAt: new Date() })
      .where(eq(adminUsers.id, existing.id));
    logger.info({ email }, "Synced bootstrap super-admin from env");
    return;
  }
  await db.insert(adminUsers).values({
    email,
    passwordHash: hash,
    name: "Super Admin",
    role: "super_admin",
    isActive: true,
  });
  logger.info({ email }, "Seeded super-admin");
}

async function ensureDefaultSettings() {
  const defaults: Array<{ key: string; value: unknown }> = [
    { key: "site.name", value: "Waplia Digital Solutions" },
    { key: "site.tagline", value: "Engineering ambitious digital products" },
  ];
  for (const d of defaults) {
    await db.insert(siteSettings).values(d).onConflictDoNothing();
  }
}
