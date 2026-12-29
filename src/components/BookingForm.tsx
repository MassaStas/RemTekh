"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CalendarClock, ChevronDown, CircleCheck, Loader2, Send, Wrench } from "lucide-react";
import { ApplianceIcon } from "@/components/ApplianceIcon";
import { cn } from "@/lib/cn";
import { BRANDS, CATALOG, PREFERRED_TIMES } from "@/lib/catalog";
import { maskPhone } from "@/lib/format";

interface Props {
  defaultService?: string;
  defaultSymptom?: string;
  compact?: boolean;
}

export function BookingForm({ defaultService, defaultSymptom, compact = false }: Props) {
  const validDefault = CATALOG.some((item) => item.slug === defaultService) ? defaultService : "";
  const [form, setForm] = useState({
    name: "",
    phone: "",
    serviceSlug: validDefault,
    brand: "",
    address: "",
    description: defaultSymptom ? `Поломка: ${defaultSymptom}` : "",
    preferredTime: PREFERRED_TIMES[0],
    consent: false,
    website: "",
  });
  const [state, setState] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");
  const [number, setNumber] = useState("");

  const brandOptions = form.serviceSlug ? BRANDS[form.serviceSlug] ?? [] : [];
  const selectedService = CATALOG.find((item) => item.slug === form.serviceSlug);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        number?: string;
        error?: string;
      } | null;
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error ?? "Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.");
      }
      setNumber(data.number ?? "");
      setState("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось отправить заявку");
      setState("idle");
    }
  }

  function reset() {
    setForm((prev) => ({
      ...prev,
      name: "",
      phone: "",
      description: "",
      consent: false,
    }));
    setState("idle");
    setError("");
  }

  if (state === "success") {
    return (
      <div className="animate-pop rounded-card border border-line glass p-8 text-center shadow-card sm:p-10">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-success-soft text-success">
          <CircleCheck className="size-7" />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold text-ink">Заявка {number} принята</h3>
        <p className="mx-auto mt-2 max-w-md text-muted">
          Диспетчер перезвонит вам в течение 5 минут, уточнит детали и подтвердит время визита мастера.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={`/track?q=${number}`} className="btn btn-primary">
            Отслеживать статус
          </Link>
          <button type="button" className="btn btn-secondary" onClick={reset}>
            Новая заявка
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-card border border-line glass p-6 shadow-card sm:p-8" noValidate>
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
          <Wrench className="size-6" />
        </span>
        <div>
          <h3 className="font-display text-xl font-bold text-ink">Вызвать мастера на дом</h3>
          <p className="mt-1 text-sm text-muted">
            Заполните форму — перезвоним в течение 5 минут и назовём предварительную стоимость.
          </p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-danger/20 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
        >
          {error}
        </div>
      )}

      <div className={cn("mt-6 grid gap-4", !compact && "sm:grid-cols-2")}>
        <div>
          <label className="label" htmlFor="bf-name">
            Ваше имя
          </label>
          <input
            id="bf-name"
            className="input"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Как к вам обращаться"
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="bf-phone">
            Телефон
          </label>
          <input
            id="bf-phone"
            className="input"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (___) ___-__-__"
            value={form.phone}
            onChange={(e) => update("phone", maskPhone(e.target.value))}
            required
          />
        </div>

        <div className={cn(!compact && "sm:col-span-2")}>
          <label className="label" htmlFor="bf-service">
            Тип техники
          </label>
          <div className="relative">
            <select
              id="bf-service"
              className="input cursor-pointer appearance-none pr-10"
              value={form.serviceSlug}
              onChange={(e) => update("serviceSlug", e.target.value)}
              required
            >
              <option value="" disabled>
                Выберите технику
              </option>
              {CATALOG.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="bf-brand">
            Бренд и модель
          </label>
          <input
            id="bf-brand"
            className="input"
            list="bf-brands"
            placeholder="Например, LG Direct Drive"
            value={form.brand}
            onChange={(e) => update("brand", e.target.value)}
          />
          <datalist id="bf-brands">
            {brandOptions.map((brand) => (
              <option key={brand} value={brand} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="label" htmlFor="bf-time">
            Удобное время визита
          </label>
          <div className="relative">
            <select
              id="bf-time"
              className="input cursor-pointer appearance-none pr-10"
              value={form.preferredTime}
              onChange={(e) => update("preferredTime", e.target.value)}
            >
              {PREFERRED_TIMES.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            <CalendarClock className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          </div>
        </div>

        <div className={cn(!compact && "sm:col-span-2")}>
          <label className="label" htmlFor="bf-address">
            Адрес
          </label>
          <input
            id="bf-address"
            className="input"
            placeholder="Город, улица, дом, квартира"
            value={form.address}
            onChange={(e) => update("address", e.target.value)}
            autoComplete="street-address"
          />
        </div>

        <div className={cn(!compact && "sm:col-span-2")}>
          <label className="label" htmlFor="bf-description">
            Что случилось?
          </label>
          <textarea
            id="bf-description"
            className="input min-h-[96px] resize-y"
            rows={3}
            placeholder="Опишите поломку: что происходит, когда началось"
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
          />
        </div>
      </div>

      {selectedService && (
        <p className="mt-4 rounded-xl bg-paper px-4 py-3 text-xs text-muted">
          Предварительно: ремонт {selectedService.name.toLowerCase()} — от{" "}
          {selectedService.fromPrice.toLocaleString("ru-RU")} ₽, займёт {selectedService.repairTime}.
          Гарантия {selectedService.warrantyMonths} месяцев.
        </p>
      )}

      <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-ink-2">
        <input
          type="checkbox"
          className="mt-0.5 size-4 cursor-pointer accent-brand"
          checked={form.consent}
          onChange={(e) => update("consent", e.target.checked)}
        />
        <span>
          Соглашаюсь на обработку персональных данных и получение звонка диспетчера. 
          <Link href="/privacy" className="whitespace-nowrap text-brand-dark underline-offset-2 hover:underline">
            Политика конфиденциальности
          </Link>
        </span>
      </label>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="bf-website">Сайт</label>
        <input
          id="bf-website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary btn-lg mt-5 w-full" disabled={state === "sending"}>
        {state === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Отправляем…
          </>
        ) : (
          <>
            <Send className="size-4" />
            Отправить заявку
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        Выезд мастера и диагностика — 0 ₽ при ремонте. Без предоплаты.
      </p>
    </form>
  );
}

/** Reads `service` and `symptom` from the URL to prefill the form (used by /contacts). */
export function BookingFormWithQuery() {
  const params = useSearchParams();
  return (
    <BookingForm
      defaultService={params.get("service") ?? undefined}
      defaultSymptom={params.get("symptom") ?? undefined}
    />
  );
}
