import { db, adminUsers, blogPosts, siteSettings } from "@workspace/db";
import { eq } from "drizzle-orm";
import { hashPassword } from "./auth";
import { logger } from "./logger";
import fs from "fs";
import path from "path";

const BLOG_SEED_DIR = path.resolve(process.cwd(), "../waplia/src/data/imported/blog");

export async function bootstrap() {
  await migrateLegacyRoles();
  await ensureSuperAdmin();
  await seedBlogPosts();
  await ensureDefaultSettings();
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

async function seedBlogPosts() {
  const existing = await db.select({ id: blogPosts.id }).from(blogPosts).limit(1);
  if (existing.length > 0) {
    logger.info("Blog posts already seeded");
    return;
  }
  if (!fs.existsSync(BLOG_SEED_DIR)) {
    logger.warn({ BLOG_SEED_DIR }, "Blog seed dir not found, skipping seed");
    return;
  }
  const files = fs.readdirSync(BLOG_SEED_DIR).filter((f) => f.endsWith(".json"));
  let inserted = 0;
  for (const f of files) {
    try {
      const raw = JSON.parse(fs.readFileSync(path.join(BLOG_SEED_DIR, f), "utf-8")) as Record<string, unknown>;
      const slug = String(raw.slug || f.replace(/\.json$/, ""));
      const title = String(raw.title || slug);
      const excerpt = String(raw.excerpt || raw.description || "");
      const content = String(raw.content || raw.body || "");
      const cover = String(raw.coverImage || raw.image || "");
      const category = String(raw.category || "");
      const tags = Array.isArray(raw.tags) ? (raw.tags as string[]) : [];
      const author = String(raw.author || "Waplia Team");
      const publishedAt = raw.publishedAt ? new Date(String(raw.publishedAt)) : new Date();
      await db.insert(blogPosts).values({
        slug,
        title,
        excerpt,
        content,
        coverImage: cover,
        category,
        tags,
        author,
        isPublished: true,
        publishedAt,
        readingMinutes: Number(raw.readingMinutes || 5),
      }).onConflictDoNothing();
      inserted++;
    } catch (err) {
      logger.warn({ err, file: f }, "Failed to seed blog post");
    }
  }
  logger.info({ inserted }, "Seeded blog posts");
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
