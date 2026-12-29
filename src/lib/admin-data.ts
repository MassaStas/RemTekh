import { desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { seedIfEmpty } from "@/db/seed";
import { requestEvents, requests, reviews, services } from "@/db/schema";
import { getPriceList } from "./data";
import type { AdminData, AdminRequest, AdminReview } from "./types";

export async function getAdminRequests(): Promise<AdminRequest[]> {
  await seedIfEmpty();
  const rows = await db
    .select({ r: requests, service: services })
    .from(requests)
    .leftJoin(services, eq(requests.serviceId, services.id))
    .orderBy(desc(requests.createdAt))
    .limit(300);

  const ids = rows.map((row) => row.r.id);
  const eventRows = ids.length
    ? await db
        .select()
        .from(requestEvents)
        .where(inArray(requestEvents.requestId, ids))
        .orderBy(desc(requestEvents.createdAt))
    : [];

  return rows.map(({ r, service }) => ({
    id: r.id,
    number: r.number,
    name: r.name,
    phone: r.phone,
    brand: r.brand,
    address: r.address,
    description: r.description,
    symptom: r.symptom,
    preferredTime: r.preferredTime,
    status: r.status,
    adminNote: r.adminNote,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
    service: service
      ? { id: service.id, name: service.name, slug: service.slug, icon: service.icon }
      : null,
    events: eventRows
      .filter((event) => event.requestId === r.id)
      .map((event) => ({
        id: event.id,
        status: event.status,
        comment: event.comment,
        createdAt: event.createdAt.toISOString(),
      })),
  }));
}

export async function getAdminReviews(): Promise<AdminReview[]> {
  await seedIfEmpty();
  const rows = await db
    .select({ r: reviews, serviceName: services.name })
    .from(reviews)
    .leftJoin(services, eq(reviews.serviceId, services.id))
    .orderBy(desc(reviews.createdAt))
    .limit(500);
  return rows.map(({ r, serviceName }) => ({
    id: r.id,
    name: r.name,
    city: r.city,
    rating: r.rating,
    text: r.text,
    status: r.status,
    createdAt: r.createdAt.toISOString(),
    serviceName,
  }));
}

export async function getAdminData(): Promise<AdminData> {
  const [requestList, reviewList, priceList] = await Promise.all([
    getAdminRequests(),
    getAdminReviews(),
    getPriceList(),
  ]);
  return {
    requests: requestList,
    reviews: reviewList,
    prices: priceList.map((group) => ({ service: group.service, items: group.items })),
  };
}
