"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, Loader2, Star, Send } from "lucide-react";
import { cn } from "@/lib/cn";
import { CATALOG } from "@/lib/catalog";

export function ReviewForm({ defaultService }: { defaultService?: string }) {
  const [form, setForm] = useState({
    name: "",
    city: "",
    rating: 0,
    text: "",
    serviceSlug: CATALOG.some((item) => item.slug === defaultService) ? defaultService : "",
  });
  const [hover, setHover] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) throw new Error(data?.error ?? "Не удалось отправить отзыв");
      setState("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось отправить отзыв");
      setState("idle");
    }
  }

  if (state === "success") {
    return (
      <div className="animate-pop rounded-card border border-line bg-success-soft/60 p-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-success text-white">
          <Send className="size-6" />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold text-ink">Спасибо за отзыв!</h3>
        <p className="mt-2 text-muted">
          Отзыв появится на сайте после проверки модератором — обычно это занимает не больше дня.
        </p>
        <button
          type="button"
          className="btn btn-secondary mt-6"
          onClick={() => {
            setForm({ name: "", city: "", rating: 0, text: "", serviceSlug: "" });
            setState("idle");
          }}
        >
          Написать ещё один
        </button>
      </div>
    );
  }

  const shown = hover || form.rating;

  return (
    <form onSubmit={submit} className="rounded-card border border-line glass p-6 shadow-card sm:p-8" noValidate>
      <h3 className="font-display text-xl font-bold text-ink">Оставить отзыв</h3>
      <p className="mt-1 text-sm text-muted">Расскажите, как прошёл ремонт. Это поможет другим клиентам выбрать сервис.</p>

      {error && (
        <div role="alert" className="mt-5 rounded-xl border border-danger/20 bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
          {error}
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="rf-name">
            Имя
          </label>
          <input
            id="rf-name"
            className="input"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Как вас представить"
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="rf-city">
            Город
          </label>
          <input
            id="rf-city"
            className="input"
            value={form.city}
            onChange={(e) => update("city", e.target.value)}
            placeholder="Москва"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="rf-service">
            Что ремонтировали
          </label>
          <div className="relative">
            <select
              id="rf-service"
              className="input cursor-pointer appearance-none pr-10"
              value={form.serviceSlug}
              onChange={(e) => update("serviceSlug", e.target.value)}
            >
              <option value="">Другое / не помню</option>
              {CATALOG.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          </div>
        </div>

        <div className="sm:col-span-2">
          <span className="label">Оценка</span>
          <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                className="cursor-pointer p-1 transition hover:scale-110"
                onMouseEnter={() => setHover(value)}
                onClick={() => update("rating", value)}
                aria-label={`Оценка ${value} из 5`}
              >
                <Star
                  className={cn(
                    "size-7",
                    value <= shown ? "fill-[#f5a623] text-[#f5a623]" : "fill-line-2 text-line-2",
                  )}
                />
              </button>
            ))}
            <span className="ml-2 text-sm text-muted">{shown > 0 ? `${shown} из 5` : "Поставьте оценку"}</span>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="label" htmlFor="rf-text">
            Текст отзыва
          </label>
          <textarea
            id="rf-text"
            className="input min-h-[120px] resize-y"
            rows={4}
            value={form.text}
            onChange={(e) => update("text", e.target.value)}
            placeholder="Что сломалось, как быстро приехал мастер, устроила ли цена"
            maxLength={1000}
            required
          />
        </div>
      </div>

      <button type="submit" className="btn btn-primary btn-lg mt-5 w-full" disabled={state === "sending"}>
        {state === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Отправляем…
          </>
        ) : (
          "Опубликовать отзыв"
        )}
      </button>
      <p className="mt-3 text-center text-xs text-muted">Отзыв пройдёт модерацию перед публикацией.</p>
    </form>
  );
}
