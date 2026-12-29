"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CircleCheck, Loader2, Search, Wrench } from "lucide-react";
import { ApplianceIcon } from "@/components/ApplianceIcon";
import { cn } from "@/lib/cn";
import { COMPANY } from "@/lib/catalog";
import { STATUS_META, formatDateTime } from "@/lib/format";
import type { TrackRequest } from "@/lib/types";

export function TrackForm() {
  const params = useSearchParams();
  const initial = params.get("q") ?? "";
  const [query, setQuery] = useState(initial);
  const [requests, setRequests] = useState<TrackRequest[] | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "done" | "empty">("idle");
  const [error, setError] = useState("");

  async function search(value: string) {
    const q = value.trim();
    if (!q) {
      setError("Введите номер заявки, например RT-48213, или номер телефона");
      setRequests(null);
      setState("idle");
      return;
    }
    setState("loading");
    setError("");
    try {
      const res = await fetch(`/api/requests/lookup?q=${encodeURIComponent(q)}`);
      const data = (await res.json().catch(() => null)) as {
        requests?: TrackRequest[];
        error?: string;
      } | null;
      if (!res.ok) throw new Error(data?.error ?? "Не удалось найти заявку");
      const list = data?.requests ?? [];
      setRequests(list);
      setState(list.length > 0 ? "done" : "empty");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось выполнить поиск");
      setRequests(null);
      setState("idle");
    }
  }

  useEffect(() => {
    if (initial) void search(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void search(query);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
      <div>
        <form onSubmit={submit} className="rounded-card border border-line glass p-6 shadow-card sm:p-8">
          <label className="label" htmlFor="track-query">
            Номер заявки или телефон
          </label>
          <div className="flex gap-2">
            <input
              id="track-query"
              className="input"
              placeholder="RT-48213 или +7 (___) ___-__-__"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
            <button
              type="submit"
              className="btn btn-primary shrink-0 px-4"
              disabled={state === "loading"}
              aria-label="Найти заявку"
            >
              {state === "loading" ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />}
              <span className="hidden sm:inline">Найти</span>
            </button>
          </div>
          {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-danger">
              {error}
            </p>
          )}
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Номер заявки мы называем при оформлении и присылаем в SMS. По телефону показываем все ваши
            заявки за последние месяцы.
          </p>
        </form>

        <ol className="mt-6 space-y-4">
          {[
            ["Новая", "Диспетчер перезвонит и подтвердит время визита."],
            ["В работе", "Мастер выехал или ремонтирует технику."],
            ["Завершена", "Техника работает, гарантия действует по квитанции."],
          ].map(([label, text], index) => {
            const keys = ["new", "in_progress", "done"] as const;
            const meta = STATUS_META[keys[index]];
            return (
              <li key={label} className="flex gap-3">
                <span className={cn("mt-1.5 size-2.5 shrink-0 rounded-full", meta.dot)} />
                <div className="text-sm">
                  <span className="font-semibold text-ink">{label}</span>
                  <span className="text-muted"> — {text}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div aria-live="polite">
        {state === "loading" && (
          <div className="card p-10 text-center text-sm text-muted">Ищем заявки…</div>
        )}

        {state === "idle" && !error && (
          <div className="card flex flex-col items-center p-10 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-brand-soft text-brand">
              <Search className="size-6" />
            </span>
            <p className="mt-4 font-semibold text-ink">Здесь появится статус вашей заявки</p>
            <p className="mt-1 text-sm text-muted">Введите номер заявки или телефон, чтобы увидеть историю ремонта.</p>
          </div>
        )}

        {state === "empty" && (
          <div className="card flex flex-col items-center p-10 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-warn-soft text-warn">
              <Wrench className="size-6" />
            </span>
            <p className="mt-4 font-semibold text-ink">Заявки не найдены</p>
            <p className="mt-1 max-w-sm text-sm text-muted">
              Проверьте номер — возможно, в нём опечатка. Если заявка оформлялась по телефону,
              позвоните нам, и мы всё подскажем.
            </p>
            <a href={COMPANY.phoneHref} className="btn btn-secondary btn-sm mt-5">
              {COMPANY.phone}
            </a>
          </div>
        )}

        {state === "done" &&
          requests?.map((request) => {
            const meta = STATUS_META[request.status];
            return (
              <article key={request.number} className="card mb-4 animate-pop overflow-hidden">
                <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-3">
                    {request.service ? (
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                        <ApplianceIcon icon={request.service.icon} className="size-5" />
                      </span>
                    ) : (
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-paper-2 text-muted">
                        <Wrench className="size-5" />
                      </span>
                    )}
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-muted">Заявка</div>
                      <div className="font-display text-base font-bold text-ink">{request.number}</div>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                      meta.badge,
                    )}
                  >
                    <span className={cn("size-1.5 rounded-full", meta.dot)} />
                    {meta.label}
                  </span>
                </header>

                <div className="grid gap-6 px-5 py-5 sm:px-6 md:grid-cols-[1.2fr_1fr]">
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
                    <div>
                      <dt className="text-xs text-muted">Техника</dt>
                      <dd className="mt-0.5 font-medium text-ink">
                        {request.service?.name ?? "Не указана"}
                        {request.brand ? ` · ${request.brand}` : ""}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Создана</dt>
                      <dd className="tnum mt-0.5 font-medium text-ink">{formatDateTime(request.createdAt)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Визит</dt>
                      <dd className="mt-0.5 font-medium text-ink">{request.preferredTime || "По договорённости"}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Статус</dt>
                      <dd className="mt-0.5 font-medium text-ink">{meta.description}</dd>
                    </div>
                    {request.description && (
                      <div className="col-span-2">
                        <dt className="text-xs text-muted">Описание</dt>
                        <dd className="mt-0.5 leading-relaxed text-ink">{request.description}</dd>
                      </div>
                    )}
                  </dl>

                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted">История</div>
                    <ol className="mt-3 space-y-0">
                      {request.events.map((event, index) => {
                        const eventMeta = STATUS_META[event.status];
                        return (
                          <li key={index} className="relative flex gap-3 pb-4 last:pb-0">
                            {index < request.events.length - 1 && (
                              <span className="absolute left-[5px] top-3 h-full w-px bg-line" />
                            )}
                            <span className={cn("relative mt-1 size-[11px] shrink-0 rounded-full ring-4 ring-white", eventMeta.dot)} />
                            <div className="text-sm">
                              <div className="font-semibold text-ink">{eventMeta.label}</div>
                              {event.comment && <div className="text-muted">{event.comment}</div>}
                              <div className="tnum mt-0.5 text-xs text-muted">{formatDateTime(event.createdAt)}</div>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </div>

                {request.status === "done" && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-success-soft/60 px-5 py-3 text-sm sm:px-6">
                    <span className="flex items-center gap-2 font-medium text-success">
                      <CircleCheck className="size-4" />
                      Ремонт завершён — гарантия действует по квитанции
                    </span>
                  </div>
                )}
              </article>
            );
          })}
      </div>
    </div>
  );
}
