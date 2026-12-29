import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { isAdmin } from "@/lib/auth";
import { reviews } from "@/db/schema";
import { isReviewStatus } from "@/lib/status";

export const dynamic = "force-dynamic";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = Number((await params).id);
  const body = (await req.json().catch(() => null)) as { status?: unknown } | null;
  if (!Number.isInteger(id) || id <= 0 || !body || typeof body.status !== "string" || !isReviewStatus(body.status)) {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const [updated] = await db
    .update(reviews)
    .set({ status: body.status })
    .where(eq(reviews.id, id))
    .returning({ status: reviews.status });

  if (!updated) {
    return NextResponse.json({ error: "Отзыв не найден" }, { status: 404 });
  }

  return NextResponse.json({ status: updated.status });
}
