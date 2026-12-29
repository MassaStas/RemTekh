import { sql } from "drizzle-orm";
import { db } from "./index";
import { brands, faq, priceItems, reviews, services, symptoms } from "./schema";
import {
  BRANDS,
  CATALOG,
  FAQ,
  PRICE_ITEMS,
  REVIEWS,
  SYMPTOMS,
} from "../lib/catalog";

let done = false;
let inflight: Promise<void> | null = null;

/**
 * Idempotent seeding: fills the catalog, reviews and FAQ on the first
 * request after a fresh database. Safe to call concurrently.
 */
export function seedIfEmpty(): Promise<void> {
  if (done) return Promise.resolve();
  if (!inflight) {
    inflight = runSeed().finally(() => {
      inflight = null;
    });
  }
  return inflight;
}

async function runSeed() {
  try {
    const [row] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(services);
    if (Number(row?.count ?? 0) > 0) {
      done = true;
      return;
    }

    await db.transaction(async (tx) => {
      const idBySlug = new Map<string, number>();

      for (const [index, item] of CATALOG.entries()) {
        const [inserted] = await tx
          .insert(services)
          .values({
            slug: item.slug,
            name: item.name,
            short: item.short,
            description: item.description,
            icon: item.icon,
            fromPrice: item.fromPrice,
            repairTime: item.repairTime,
            warrantyMonths: item.warrantyMonths,
            popular: item.popular,
            sortOrder: index,
          })
          .onConflictDoNothing({ target: services.slug })
          .returning({ id: services.id });

        if (!inserted) continue;
        idBySlug.set(item.slug, inserted.id);

        const brandList = BRANDS[item.slug] ?? [];
        if (brandList.length) {
          await tx.insert(brands).values(
            brandList.map((name, i) => ({
              serviceId: inserted.id,
              name,
              sortOrder: i,
            })),
          );
        }

        const symptomList = SYMPTOMS[item.slug] ?? [];
        if (symptomList.length) {
          await tx.insert(symptoms).values(
            symptomList.map((s, i) => ({
              serviceId: inserted.id,
              name: s.name,
              priceMin: s.priceMin,
              priceMax: s.priceMax,
              sortOrder: i,
            })),
          );
        }

        const priceList = PRICE_ITEMS[item.slug] ?? [];
        if (priceList.length) {
          await tx.insert(priceItems).values(
            priceList.map((p, i) => ({
              serviceId: inserted.id,
              name: p.name,
              priceMin: p.priceMin,
              priceMax: p.priceMax,
              warrantyMonths: p.warrantyMonths ?? item.warrantyMonths,
              sortOrder: i,
            })),
          );
        }
      }

      if (idBySlug.size > 0) {
        const reviewRows = REVIEWS.map((r, i) => ({
          name: r.name,
          city: r.city,
          rating: r.rating,
          text: r.text,
          status: "approved" as const,
          sortOrder: i,
          createdAt: new Date(Date.now() - (REVIEWS.length - i) * 36 * 60 * 60 * 1000),
          serviceId: r.service ? idBySlug.get(r.service) ?? null : null,
        }));
        await tx.insert(reviews).values(reviewRows);
      }

      await tx.insert(faq).values(
        FAQ.map((f, i) => ({ question: f.question, answer: f.answer, sortOrder: i })),
      );
    });

    done = true;
  } catch (error) {
    console.error("[seed] failed to seed database", error);
  }
}
