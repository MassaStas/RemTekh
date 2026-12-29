import type { RequestStatus, ReviewStatus } from "./status";

const TZ = "Europe/Moscow";

const rubFormat = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function rub(value: number): string {
  return rubFormat.format(value);
}

export function priceRange(min: number, max: number): string {
  if (max === 0) return "Бесплатно";
  if (min >= max) return rub(min);
  return `${rub(min)} — ${rub(max)}`;
}

export function formatDate(value: Date | string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
  }).format(new Date(value));
}

export function formatDateTime(value: Date | string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TZ,
  }).format(new Date(value));
}

export function normalizePhone(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 11 && (digits.startsWith("8") || digits.startsWith("7"))) {
    digits = digits.slice(1);
  }
  if (digits.length === 10) digits = `7${digits}`;
  return digits;
}

export function formatPhone(value: string): string {
  const digits = normalizePhone(value);
  if (digits.length !== 11) return value;
  return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
}

/** Progressive input mask for Russian phone numbers. */
export function maskPhone(raw: string): string {
  if (raw === "") return "";
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("7") || digits.startsWith("8")) digits = digits.slice(1);
  digits = digits.slice(0, 10);
  if (digits.length === 0) return "";
  const out = ["+7 ("];
  if (digits.length > 0) out.push(digits.slice(0, 3));
  if (digits.length > 3) out.push(") ", digits.slice(3, 6));
  if (digits.length > 6) out.push("-", digits.slice(6, 8));
  if (digits.length > 8) out.push("-", digits.slice(8, 10));
  return out.join("");
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export interface StatusMeta {
  label: string;
  badge: string;
  dot: string;
  description: string;
}

export const STATUS_META: Record<RequestStatus, StatusMeta> = {
  new: {
    label: "Новая",
    badge: "bg-info-soft text-info",
    dot: "bg-info",
    description: "Заявка принята, диспетчер свяжется с вами",
  },
  in_progress: {
    label: "В работе",
    badge: "bg-warn-soft text-warn",
    dot: "bg-warn",
    description: "Мастер назначен и выполняет ремонт",
  },
  done: {
    label: "Завершена",
    badge: "bg-success-soft text-success",
    dot: "bg-success",
    description: "Ремонт выполнен, действует гарантия",
  },
  cancelled: {
    label: "Отменена",
    badge: "bg-danger-soft text-danger",
    dot: "bg-danger",
    description: "Заявка отменена",
  },
};

export const REVIEW_STATUS_META: Record<ReviewStatus, { label: string; badge: string }> = {
  pending: { label: "На модерации", badge: "bg-warn-soft text-warn" },
  approved: { label: "Опубликован", badge: "bg-success-soft text-success" },
  rejected: { label: "Отклонён", badge: "bg-danger-soft text-danger" },
};
