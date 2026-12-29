import { boolean, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import type { RequestStatus, ReviewStatus } from "@/lib/status";

const pk = () => integer("id").primaryKey().generatedAlwaysAsIdentity();
const sortOrder = () => integer("sort_order").notNull().default(0);
const createdAt = () =>
  timestamp("created_at", { mode: "date" }).notNull().defaultNow();

export const services = pgTable("services", {
  id: pk(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  short: text("short").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  fromPrice: integer("from_price").notNull().default(0),
  repairTime: text("repair_time").notNull(),
  warrantyMonths: integer("warranty_months").notNull().default(12),
  popular: boolean("popular").notNull().default(false),
  sortOrder: sortOrder(),
});

export const brands = pgTable("brands", {
  id: pk(),
  serviceId: integer("service_id")
    .notNull()
    .references(() => services.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  sortOrder: sortOrder(),
});

export const symptoms = pgTable("symptoms", {
  id: pk(),
  serviceId: integer("service_id")
    .notNull()
    .references(() => services.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  priceMin: integer("price_min").notNull(),
  priceMax: integer("price_max").notNull(),
  sortOrder: sortOrder(),
});

export const priceItems = pgTable("price_items", {
  id: pk(),
  serviceId: integer("service_id")
    .notNull()
    .references(() => services.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  priceMin: integer("price_min").notNull(),
  priceMax: integer("price_max").notNull(),
  warrantyMonths: integer("warranty_months").notNull().default(12),
  sortOrder: sortOrder(),
});

export const requests = pgTable("requests", {
  id: pk(),
  number: text("number").notNull().unique(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  serviceId: integer("service_id")
    .notNull()
    .references(() => services.id),
  brand: text("brand").notNull().default(""),
  address: text("address").notNull().default(""),
  description: text("description").notNull().default(""),
  symptom: text("symptom").notNull().default(""),
  preferredTime: text("preferred_time").notNull().default(""),
  status: text("status").$type<RequestStatus>().notNull().default("new"),
  source: text("source").notNull().default("site"),
  adminNote: text("admin_note").notNull().default(""),
  createdAt: createdAt(),
  updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
});

export const requestEvents = pgTable("request_events", {
  id: pk(),
  requestId: integer("request_id")
    .notNull()
    .references(() => requests.id, { onDelete: "cascade" }),
  status: text("status").$type<RequestStatus>().notNull(),
  comment: text("comment").notNull().default(""),
  createdAt: createdAt(),
});

export const reviews = pgTable("reviews", {
  id: pk(),
  name: text("name").notNull(),
  city: text("city").notNull().default(""),
  rating: integer("rating").notNull(),
  text: text("text").notNull(),
  serviceId: integer("service_id").references(() => services.id, {
    onDelete: "set null",
  }),
  status: text("status").$type<ReviewStatus>().notNull().default("pending"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: createdAt(),
});

export const faq = pgTable("faq", {
  id: pk(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  sortOrder: sortOrder(),
});

export type ServiceRow = typeof services.$inferSelect;
export type BrandRow = typeof brands.$inferSelect;
export type SymptomRow = typeof symptoms.$inferSelect;
export type PriceItemRow = typeof priceItems.$inferSelect;
export type RequestRow = typeof requests.$inferSelect;
export type RequestEventRow = typeof requestEvents.$inferSelect;
export type ReviewRow = typeof reviews.$inferSelect;
export type FaqRow = typeof faq.$inferSelect;
