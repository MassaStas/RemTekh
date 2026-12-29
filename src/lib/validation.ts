import { z } from "zod";
import { normalizePhone } from "./format";

export const requestSchema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(60, "Слишком длинное имя"),
  phone: z.string().refine(
    (value) => normalizePhone(value).length === 11,
    "Укажите корректный номер телефона",
  ),
  serviceSlug: z.string().min(1, "Выберите тип техники"),
  brand: z.string().trim().max(60, "Слишком длинное название бренда").optional().default(""),
  address: z.string().trim().max(200, "Слишком длинный адрес").optional().default(""),
  description: z.string().trim().max(1000, "Максимум 1000 символов").optional().default(""),
  preferredTime: z.string().trim().max(60).optional().default(""),
  symptom: z.string().trim().max(120).optional().default(""),
  consent: z
    .boolean()
    .refine((value) => value, "Нужно согласие на обработку персональных данных"),
  website: z.string().max(0).optional(),
});

export type RequestInput = z.infer<typeof requestSchema>;

export const reviewSchema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(60, "Слишком длинное имя"),
  city: z.string().trim().max(60).optional().default(""),
  rating: z.coerce.number().int("Поставьте оценку").min(1, "Поставьте оценку").max(5),
  text: z.string().trim().min(10, "Напишите хотя бы пару слов").max(1000, "Максимум 1000 символов"),
  serviceSlug: z.string().optional().default(""),
});

export type ReviewInput = z.infer<typeof reviewSchema>;

export function firstError(error: { issues: { message: string }[] }): string {
  return error.issues[0]?.message ?? "Проверьте правильность заполнения формы";
}
