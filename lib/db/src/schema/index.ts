import {
  pgTable,
  serial,
  text,
  varchar,
  timestamp,
  boolean,
  integer,
  jsonb,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const adminUsers = pgTable(
  "admin_users",
  {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 320 }).notNull(),
    passwordHash: text("password_hash").notNull(),
    name: varchar("name", { length: 200 }).notNull().default(""),
    role: varchar("role", { length: 32 }).notNull().default("editor"),
    isActive: boolean("is_active").notNull().default(true),
    lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    emailUnique: uniqueIndex("admin_users_email_unique").on(t.email),
  }),
);

export const leads = pgTable(
  "leads",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 200 }).notNull(),
    email: varchar("email", { length: 320 }).notNull(),
    phone: varchar("phone", { length: 64 }).default(""),
    company: varchar("company", { length: 200 }).default(""),
    website: varchar("website", { length: 500 }).default(""),
    subject: varchar("subject", { length: 300 }).default(""),
    service: varchar("service", { length: 120 }).default(""),
    budget: varchar("budget", { length: 64 }).default(""),
    message: text("message").notNull().default(""),
    source: varchar("source", { length: 64 }).notNull().default("contact-form"),
    pagePath: varchar("page_path", { length: 500 }).default(""),
    referrer: varchar("referrer", { length: 500 }).default(""),
    userAgent: text("user_agent").default(""),
    ipAddress: varchar("ip_address", { length: 64 }).default(""),
    status: varchar("status", { length: 32 }).notNull().default("new"),
    notes: text("notes").default(""),
    crmSyncedAt: timestamp("crm_synced_at", { withTimezone: true }),
    crmResponse: jsonb("crm_response"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    statusIdx: index("leads_status_idx").on(t.status),
    createdAtIdx: index("leads_created_at_idx").on(t.createdAt),
  }),
);

export const crmSettings = pgTable("crm_settings", {
  id: serial("id").primaryKey(),
  enabled: boolean("enabled").notNull().default(false),
  webhookUrl: text("webhook_url").notNull().default(""),
  authHeader: text("auth_header").default(""),
  customHeaders: jsonb("custom_headers").$type<Record<string, string>>(),
  retryCount: integer("retry_count").notNull().default(2),
  lastTestAt: timestamp("last_test_at", { withTimezone: true }),
  lastTestStatus: varchar("last_test_status", { length: 32 }).default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const crmSyncLogs = pgTable(
  "crm_sync_logs",
  {
    id: serial("id").primaryKey(),
    leadId: integer("lead_id").references(() => leads.id, { onDelete: "cascade" }),
    success: boolean("success").notNull(),
    statusCode: integer("status_code"),
    responseBody: text("response_body"),
    errorMessage: text("error_message"),
    attempt: integer("attempt").notNull().default(1),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    leadIdx: index("crm_sync_logs_lead_idx").on(t.leadId),
  }),
);

export const pages = pgTable(
  "pages",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 200 }).notNull(),
    title: varchar("title", { length: 300 }).notNull(),
    description: text("description").default(""),
    content: text("content").notNull().default(""),
    isPublished: boolean("is_published").notNull().default(true),
    showInMenu: boolean("show_in_menu").notNull().default(false),
    metaTitle: varchar("meta_title", { length: 300 }).default(""),
    metaDescription: text("meta_description").default(""),
    ogImage: varchar("og_image", { length: 500 }).default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    slugUnique: uniqueIndex("pages_slug_unique").on(t.slug),
  }),
);

export const blogPosts = pgTable(
  "blog_posts",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 200 }).notNull(),
    title: varchar("title", { length: 300 }).notNull(),
    excerpt: text("excerpt").default(""),
    content: text("content").notNull().default(""),
    coverImage: varchar("cover_image", { length: 500 }).default(""),
    category: varchar("category", { length: 120 }).default(""),
    tags: jsonb("tags").$type<string[]>().default([]),
    author: varchar("author", { length: 200 }).default("Waplia Team"),
    isPublished: boolean("is_published").notNull().default(true),
    publishedAt: timestamp("published_at", { withTimezone: true }).defaultNow(),
    // When set in the future, the public read endpoint hides the post until
    // the timestamp passes — a lightweight scheduling primitive.
    scheduledAt: timestamp("scheduled_at", { withTimezone: true }),
    metaTitle: varchar("meta_title", { length: 300 }).default(""),
    metaDescription: text("meta_description").default(""),
    ogImage: varchar("og_image", { length: 500 }).default(""),
    readingMinutes: integer("reading_minutes").default(5),
    // Optional rich-text TOC enabled flag (renderer reads headings from
    // content). False keeps the legacy linear post layout.
    showToc: boolean("show_toc").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    slugUnique: uniqueIndex("blog_posts_slug_unique").on(t.slug),
    publishedIdx: index("blog_posts_published_idx").on(t.isPublished, t.publishedAt),
  }),
);

export const seoOverrides = pgTable(
  "seo_overrides",
  {
    id: serial("id").primaryKey(),
    path: varchar("path", { length: 500 }).notNull(),
    title: varchar("title", { length: 300 }).default(""),
    description: text("description").default(""),
    keywords: text("keywords").default(""),
    ogImage: varchar("og_image", { length: 500 }).default(""),
    canonical: varchar("canonical", { length: 500 }).default(""),
    noindex: boolean("noindex").notNull().default(false),
    structuredData: jsonb("structured_data"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    pathUnique: uniqueIndex("seo_overrides_path_unique").on(t.path),
  }),
);

export const navMenus = pgTable("nav_menus", {
  id: serial("id").primaryKey(),
  location: varchar("location", { length: 64 }).notNull(),
  items: jsonb("items").notNull().default([]),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => ({
  locationUnique: uniqueIndex("nav_menus_location_unique").on(t.location),
}));

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  key: varchar("key", { length: 120 }).notNull(),
  value: jsonb("value"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => ({
  keyUnique: uniqueIndex("site_settings_key_unique").on(t.key),
}));

export const mediaAssets = pgTable("media_assets", {
  id: serial("id").primaryKey(),
  filename: varchar("filename", { length: 300 }).notNull(),
  url: text("url").notNull(),
  mimeType: varchar("mime_type", { length: 120 }).default(""),
  sizeBytes: integer("size_bytes").default(0),
  altText: varchar("alt_text", { length: 300 }).default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  authorName: varchar("author_name", { length: 200 }).notNull(),
  authorRole: varchar("author_role", { length: 200 }).default(""),
  authorCompany: varchar("author_company", { length: 200 }).default(""),
  authorAvatar: varchar("author_avatar", { length: 500 }).default(""),
  rating: integer("rating").default(5),
  quote: text("quote").notNull(),
  isFeatured: boolean("is_featured").notNull().default(false),
  isPublished: boolean("is_published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: varchar("category", { length: 120 }).default("general"),
  isPublished: boolean("is_published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  // Optional placement assignment so FAQs can be attached to a specific
  // public location (e.g. "global", "service:web-development",
  // "industry:education", "page:/about"). When NULL the FAQ is global.
  placement: varchar("placement", { length: 200 }).default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

// Unified table backing the WordPress-style "structured" public pages —
// services / industries / trending-solutions / hire-developers. Each row
// matches the JSON shape produced by the static `imported/**` scrape so
// the public site can transparently swap a CMS row in for the static file
// when present, with full static fallback when absent.
export const cmsPages = pgTable(
  "cms_pages",
  {
    id: serial("id").primaryKey(),
    kind: varchar("kind", { length: 32 }).notNull(), // 'service' | 'industry' | 'trending' | 'hire'
    slug: varchar("slug", { length: 200 }).notNull(),
    title: varchar("title", { length: 300 }).notNull(),
    h1: varchar("h1", { length: 300 }).default(""),
    description: text("description").default(""),
    hero: varchar("hero", { length: 800 }).default(""),
    intro: jsonb("intro").$type<string[]>().default([]),
    sections: jsonb("sections")
      .$type<Array<{ heading: string; paragraphs: string[]; items: string[] }>>()
      .default([]),
    faqs: jsonb("faqs").$type<Array<{ question: string; answer: string }>>().default([]),
    groupName: varchar("group_name", { length: 200 }).default(""),
    metaTitle: varchar("meta_title", { length: 300 }).default(""),
    metaDescription: text("meta_description").default(""),
    ogImage: varchar("og_image", { length: 500 }).default(""),
    isPublished: boolean("is_published").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    source: varchar("source", { length: 32 }).notNull().default("manual"), // 'imported' | 'manual'
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    kindSlugUnique: uniqueIndex("cms_pages_kind_slug_unique").on(t.kind, t.slug),
    kindIdx: index("cms_pages_kind_idx").on(t.kind, t.isPublished),
  }),
);

// Blog taxonomy — categories and tags as first-class records so the admin
// can manage them without re-typing strings on every post. The blog_posts
// table keeps the legacy free-text `category` and `tags` columns as a
// fallback / cache; the join tables below are the source of truth.
export const blogCategories = pgTable(
  "blog_categories",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 120 }).notNull(),
    name: varchar("name", { length: 200 }).notNull(),
    description: text("description").default(""),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({ slugUnique: uniqueIndex("blog_categories_slug_unique").on(t.slug) }),
);

export const blogTags = pgTable(
  "blog_tags",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 120 }).notNull(),
    name: varchar("name", { length: 200 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({ slugUnique: uniqueIndex("blog_tags_slug_unique").on(t.slug) }),
);

// Append-only audit / revision log for editable content. Every PATCH on a
// CMS page or blog post snapshots the previous state here so an editor can
// review history and roll back. We keep this generic (entity + id) so we
// don't have to add a per-table revision schema.
export const contentRevisions = pgTable(
  "content_revisions",
  {
    id: serial("id").primaryKey(),
    entity: varchar("entity", { length: 32 }).notNull(), // 'cms_page' | 'blog_post' | 'page'
    entityId: integer("entity_id").notNull(),
    snapshot: jsonb("snapshot").notNull(),
    editorEmail: varchar("editor_email", { length: 320 }).default(""),
    note: varchar("note", { length: 300 }).default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({ byEntity: index("content_revisions_entity_idx").on(t.entity, t.entityId, t.createdAt) }),
);

// ---------- Zod insert/select helpers ----------
export const insertAdminUserSchema = createInsertSchema(adminUsers).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  lastLoginAt: true,
});
export type AdminUser = typeof adminUsers.$inferSelect;
export type InsertAdminUser = Omit<typeof adminUsers.$inferInsert, "id" | "createdAt" | "updatedAt" | "lastLoginAt">;

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  crmSyncedAt: true,
  crmResponse: true,
});
export type Lead = typeof leads.$inferSelect;
export type InsertLead = Omit<typeof leads.$inferInsert, "id" | "createdAt" | "updatedAt" | "crmSyncedAt" | "crmResponse">;

// NOTE: We deliberately use drizzle's `$inferInsert` for these `Insert*`
// types instead of `z.infer<typeof insertXxxSchema>` because the version
// of drizzle-zod in use returns a ZodObject shape that TypeScript cannot
// satisfy when emitting `.d.ts` files for project references.
export const insertPageSchema = createInsertSchema(pages).omit({ id: true, createdAt: true, updatedAt: true });
export type Page = typeof pages.$inferSelect;
export type InsertPage = Omit<typeof pages.$inferInsert, "id" | "createdAt" | "updatedAt">;

export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({ id: true, createdAt: true, updatedAt: true });
export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = Omit<typeof blogPosts.$inferInsert, "id" | "createdAt" | "updatedAt">;

export const insertSeoOverrideSchema = createInsertSchema(seoOverrides).omit({ id: true, createdAt: true, updatedAt: true });
export type SeoOverride = typeof seoOverrides.$inferSelect;
export type InsertSeoOverride = Omit<typeof seoOverrides.$inferInsert, "id" | "createdAt" | "updatedAt">;

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({ id: true, createdAt: true, updatedAt: true });
export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = Omit<typeof testimonials.$inferInsert, "id" | "createdAt" | "updatedAt">;

export const insertFaqSchema = createInsertSchema(faqs).omit({ id: true, createdAt: true, updatedAt: true });
export type Faq = typeof faqs.$inferSelect;
export type InsertFaq = Omit<typeof faqs.$inferInsert, "id" | "createdAt" | "updatedAt">;

export const insertCmsPageSchema = createInsertSchema(cmsPages).omit({ id: true, createdAt: true, updatedAt: true });
export type CmsPage = typeof cmsPages.$inferSelect;
export type InsertCmsPage = Omit<typeof cmsPages.$inferInsert, "id" | "createdAt" | "updatedAt">;

export const insertBlogCategorySchema = createInsertSchema(blogCategories).omit({ id: true, createdAt: true });
export type BlogCategory = typeof blogCategories.$inferSelect;
export type InsertBlogCategory = Omit<typeof blogCategories.$inferInsert, "id" | "createdAt">;

export const insertBlogTagSchema = createInsertSchema(blogTags).omit({ id: true, createdAt: true });
export type BlogTag = typeof blogTags.$inferSelect;
export type InsertBlogTag = Omit<typeof blogTags.$inferInsert, "id" | "createdAt">;

export type ContentRevision = typeof contentRevisions.$inferSelect;
export type InsertContentRevision = Omit<typeof contentRevisions.$inferInsert, "id" | "createdAt">;
