import { cache } from "react";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { seedIfEmpty } from "@/db/seed";
import {
  brands,
  faq,
  priceItems,
  reviews,
  services,
  symptoms,
  type PriceItemRow,
  type ServiceRow,
  type SymptomRow,
} from "@/db/schema";
import type { PriceListEntry } from "./types";

export type ReviewWithService = {
  id: number;
  name: string;
  city: string;
  rating: number;
  text: string;
  createdAt: Date;
  serviceName: string | null;
};

export const getServices = cache(async (): Promise<ServiceRow[]> => {
  await seedIfEmpty();
  return db.select().from(services).orderBy(asc(services.sortOrder));
});

export interface ServiceDetail {
  service: ServiceRow;
  brands: string[];
  symptoms: SymptomRow[];
  priceItems: PriceItemRow[];
}

export const getServiceBySlug = cache(
  async (slug: string): Promise<ServiceDetail | null> => {
    await seedIfEmpty();
    const [service] = await db
      .select()
      .from(services)
      .where(eq(services.slug, slug))
      .limit(1);
    if (!service) return null;

    const [brandRows, symptomRows, priceRows] = await Promise.all([
      db
        .select({ name: brands.name })
        .from(brands)
        .where(eq(brands.serviceId, service.id))
        .orderBy(asc(brands.sortOrder)),
      db
        .select()
        .from(symptoms)
        .where(eq(symptoms.serviceId, service.id))
        .orderBy(asc(symptoms.sortOrder)),
      db
        .select()
        .from(priceItems)
        .where(eq(priceItems.serviceId, service.id))
        .orderBy(asc(priceItems.sortOrder)),
    ]);

    return {
      service,
      brands: brandRows.map((b) => b.name),
      symptoms: symptomRows,
      priceItems: priceRows,
    };
  },
);

export const getPriceList = cache(async (): Promise<PriceListEntry[]> => {
  await seedIfEmpty();
  const [serviceRows, priceRows] = await Promise.all([
    db.select().from(services).orderBy(asc(services.sortOrder)),
    db.select().from(priceItems).orderBy(asc(priceItems.sortOrder)),
  ]);
  return serviceRows.map((service) => ({
    service: {
      id: service.id,
      slug: service.slug,
      name: service.name,
      icon: service.icon,
      fromPrice: service.fromPrice,
      warrantyMonths: service.warrantyMonths,
    },
    items: priceRows
      .filter((item) => item.serviceId === service.id)
      .map((item) => ({
        id: item.id,
        name: item.name,
        priceMin: item.priceMin,
        priceMax: item.priceMax,
        warrantyMonths: item.warrantyMonths,
      })),
  }));
});

export interface SymptomOption {
  name: string;
  priceMin: number;
  priceMax: number;
}

export const getSymptomMap = cache(async (): Promise<Record<string, SymptomOption[]>> => {
  await seedIfEmpty();
  const [serviceRows, symptomRows] = await Promise.all([
    db.select({ id: services.id, slug: services.slug }).from(services),
    db.select().from(symptoms).orderBy(asc(symptoms.sortOrder)),
  ]);
  const slugById = new Map(serviceRows.map((s) => [s.id, s.slug]));
  const map: Record<string, SymptomOption[]> = {};
  for (const row of symptomRows) {
    const slug = slugById.get(row.serviceId);
    if (!slug) continue;
    (map[slug] ??= []).push({ name: row.name, priceMin: row.priceMin, priceMax: row.priceMax });
  }
  return map;
});

export const getApprovedReviews = cache(
  async (limit?: number): Promise<ReviewWithService[]> => {
    await seedIfEmpty();
    const query = db
      .select({
        id: reviews.id,
        name: reviews.name,
        city: reviews.city,
        rating: reviews.rating,
        text: reviews.text,
        createdAt: reviews.createdAt,
        serviceName: services.name,
      })
      .from(reviews)
      .leftJoin(services, eq(reviews.serviceId, services.id))
      .where(eq(reviews.status, "approved"))
      .orderBy(desc(reviews.createdAt));
    const rows = limit ? await query.limit(limit) : await query;
    return rows;
  },
);

export const getFaq = cache(async () => {
  await seedIfEmpty();
  return db.select().from(faq).orderBy(asc(faq.sortOrder));
});
