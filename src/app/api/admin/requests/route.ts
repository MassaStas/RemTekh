import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getAdminRequests } from "@/lib/admin-data";
import { isRequestStatus } from "@/lib/status";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const status = new URL(req.url).searchParams.get("status") ?? "";
  const rows = await getAdminRequests();
  const requests = status && isRequestStatus(status) ? rows.filter((r) => r.status === status) : rows;
  return NextResponse.json({ requests });
}
