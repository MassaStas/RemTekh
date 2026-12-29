import { NextResponse } from "next/server";
import { desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { seedIfEmpty } from "@/db/seed";
import { requestEvents, requests, services } from "@/db/schema";
import { normalizePhone } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim();
  if (!q) {
    return NextResponse.json({ requests: [] });
  }

  await seedIfEmpty();

  const numberMatch = q.toUpperCase().replace(/\s+/g, "").match(/^RT-?(\d{3,6})$/);
  const phone = normalizePhone(q);

  const where = numberMatch
    ? eq(requests.number, `RT-${numberMatch[1]}`)
    : phone.length === 11
      ? eq(requests.phone, phone)
      : null;

  if (!where) {
    return NextResponse.json(
      { error: "Введите номер заявки (например, RT-48213) или номер телефона" },
      { status: 400 },
    );
  }

  const rows = await db
    .select({
      r: requests,
      serviceName: services.name,
      serviceIcon: services.icon,
      serviceSlug: services.slug,
    })
    .from(requests)
    .leftJoin(services, eq(requests.serviceId, services.id))
    .where(where)
    .orderBy(desc(requests.createdAt))
    .limit(10);

  const ids = rows.map((row) => row.r.id);
  const events = ids.length
    ? await db
        .select()
        .from(requestEvents)
        .where(inArray(requestEvents.requestId, ids))
        .orderBy(desc(requestEvents.createdAt))
    : [];

  return NextResponse.json({
    requests: rows.map(({ r, serviceName, serviceIcon, serviceSlug }) => ({
      number: r.number,
      status: r.status,
      brand: r.brand,
      description: r.description,
      preferredTime: r.preferredTime,
      createdAt: r.createdAt.toISOString(),
      service: serviceName ? { name: serviceName, icon: serviceIcon, slug: serviceSlug } : null,
      events: events
        .filter((event) => event.requestId === r.id)
        .map((event) => ({
          status: event.status,
          comment: event.comment,
          createdAt: event.createdAt.toISOString(),
        })),
    })),
  });
}
