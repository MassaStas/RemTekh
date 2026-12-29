import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { isAdmin } from "@/lib/auth";
import { priceItems } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = Number((await params).id);
  const body = (await req.json().catch(() => null)) as {
    name?: unknown;
    priceMin?: unknown;
    priceMax?: unknown;
  } | null;

  if (
    !Number.isInteger(id) ||
    id <= 0 ||
    !body ||
    typeof body.name !== "string" ||
    body.name.trim().length === 0 ||
    body.name.length > 120 ||
    typeof body.priceMin !== "number" ||
    typeof body.priceMax !== "number" ||
    body.priceMin < 0 ||
    body.priceMax < 0
  ) {
    return NextResponse.json({ error: "Проверьте название и цены" }, { status: 400 });
  }

  const [updated] = await db
    .update(priceItems)
    .set({
      name: body.name.trim(),
      priceMin: Math.round(body.priceMin),
      priceMax: Math.round(Math.max(body.priceMin, body.priceMax)),
    })
    .where(eq(priceItems.id, id))
    .returning({
      id: priceItems.id,
      name: priceItems.name,
      priceMin: priceItems.priceMin,
      priceMax: priceItems.priceMax,
      warrantyMonths: priceItems.warrantyMonths,
    });

  if (!updated) {
    return NextResponse.json({ error: "Позиция не найдена" }, { status: 404 });
  }

  return NextResponse.json(updated);
}
