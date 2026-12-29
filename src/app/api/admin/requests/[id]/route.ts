import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { isAdmin } from "@/lib/auth";
import { requestEvents, requests } from "@/db/schema";
import { isRequestStatus } from "@/lib/status";

export const dynamic = "force-dynamic";

const STATUS_COMMENTS: Record<string, string> = {
  in_progress: "Мастер назначен, заказ передан в работу",
  done: "Ремонт завершён, техника проверена",
  cancelled: "Заявка отменена",
};

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Некорректный идентификатор" }, { status: 400 });
  }

  const body = (await req.json().catch(() => null)) as {
    status?: unknown;
    adminNote?: unknown;
  } | null;
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const patch: { status?: (typeof requests.$inferInsert)["status"]; adminNote?: string } = {};
  if (typeof body.status === "string") {
    if (!isRequestStatus(body.status)) {
      return NextResponse.json({ error: "Неизвестный статус" }, { status: 400 });
    }
    patch.status = body.status;
  }
  if (typeof body.adminNote === "string") {
    if (body.adminNote.length > 2000) {
      return NextResponse.json({ error: "Комментарий слишком длинный" }, { status: 400 });
    }
    patch.adminNote = body.adminNote;
  }
  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "Нет данных для обновления" }, { status: 400 });
  }

  const [existing] = await db
    .select({ id: requests.id, status: requests.status })
    .from(requests)
    .where(eq(requests.id, id))
    .limit(1);
  if (!existing) {
    return NextResponse.json({ error: "Заявка не найдена" }, { status: 404 });
  }

  const statusChanged = patch.status !== undefined && patch.status !== existing.status;

  const [updated] = await db
    .update(requests)
    .set({ ...patch, updatedAt: new Date() })
    .where(eq(requests.id, id))
    .returning({
      status: requests.status,
      adminNote: requests.adminNote,
      updatedAt: requests.updatedAt,
    });

  if (statusChanged && patch.status) {
    await db.insert(requestEvents).values({
      requestId: id,
      status: patch.status,
      comment: STATUS_COMMENTS[patch.status] ?? "Статус изменён",
    });
  }

  const events = await db
    .select()
    .from(requestEvents)
    .where(eq(requestEvents.requestId, id))
    .orderBy(requestEvents.id);

  return NextResponse.json({
    status: updated?.status,
    adminNote: updated?.adminNote,
    updatedAt: updated?.updatedAt.toISOString(),
    events: events.map((event) => ({
      id: event.id,
      status: event.status,
      comment: event.comment,
      createdAt: event.createdAt.toISOString(),
    })),
  });
}
