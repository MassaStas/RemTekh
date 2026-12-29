import { NextResponse } from "next/server";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { seedIfEmpty } from "@/db/seed";
import { requestEvents, requests, services } from "@/db/schema";
import { normalizePhone } from "@/lib/format";
import { firstError, requestSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

async function generateNumber(): Promise<string> {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const candidate = `RT-${Math.floor(10000 + Math.random() * 90000)}`;
    const [exists] = await db
      .select({ id: requests.id })
      .from(requests)
      .where(eq(requests.number, candidate))
      .limit(1);
    if (!exists) return candidate;
  }
  const [row] = await db.select({ count: sql<number>`count(*)::int` }).from(requests);
  return `RT-${String(40000 + Number(row?.count ?? 0)).slice(-5)}`;
}

export async function POST(req: Request) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: firstError(parsed.error) }, { status: 400 });
  }

  const data = parsed.data;
  await seedIfEmpty();

  const [service] = await db
    .select({ id: services.id })
    .from(services)
    .where(eq(services.slug, data.serviceSlug))
    .limit(1);
  if (!service) {
    return NextResponse.json({ error: "Выберите тип техники" }, { status: 400 });
  }

  const number = await generateNumber();
  const [created] = await db
    .insert(requests)
    .values({
      number,
      name: data.name,
      phone: normalizePhone(data.phone),
      serviceId: service.id,
      brand: data.brand,
      address: data.address,
      description: data.description,
      preferredTime: data.preferredTime,
      symptom: data.symptom,
      status: "new",
      source: "site",
    })
    .returning({ id: requests.id, number: requests.number });

  await db.insert(requestEvents).values({
    requestId: created.id,
    status: "new",
    comment: "Заявка создана на сайте",
  });

  return NextResponse.json({ ok: true, id: created.id, number: created.number });
}
