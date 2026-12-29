import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "remtekh_admin";

function adminPin(): string {
  return process.env.ADMIN_PIN ?? "1234";
}

function secret(): string {
  return process.env.SESSION_SECRET ?? "remtekh-session-secret";
}

export function adminToken(): string {
  return createHmac("sha256", secret()).update(adminPin()).digest("hex");
}

export function checkPin(value: string): boolean {
  const a = Buffer.from(value);
  const b = Buffer.from(adminPin());
  return a.length === b.length && timingSafeEqual(a, b);
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  const cookie = store.get(ADMIN_COOKIE);
  if (!cookie) return false;
  return safeEqual(cookie.value, adminToken());
}
