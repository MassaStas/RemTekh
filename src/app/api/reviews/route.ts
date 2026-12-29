import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { seedIfEmpty } from "@/db/seed";
import { reviews, services } from "@/db/schema";
import { firstError, reviewSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: firstError(parsed.error) }, { status: 400 });
  }

  const data = parsed.data;
  await seedIfEmpty();

  let serviceId: number | null = null;
  if (data.serviceSlug) {
    const [service] = await db
      .select({ id: services.id })
      .from(services)
      .where(eq(services.slug, data.serviceSlug))
      .limit(1);
    serviceId = service?.id ?? null;
  }

  await db.insert(reviews).values({
    name: data.name,
    city: data.city,
    rating: data.rating,
    text: data.text,
    serviceId,
    status: "pending",
  });

  return NextResponse.json({ ok: true });
}
