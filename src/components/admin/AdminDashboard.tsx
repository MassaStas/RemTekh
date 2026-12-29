"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Inbox,
  Loader2,
  LogOut,
  MessageSquareText,
  RefreshCw,
  Save,
  Wrench,
} from "lucide-react";
import { ApplianceIcon } from "@/components/ApplianceIcon";
import { Stars } from "@/components/ui/Stars";
import { cn } from "@/lib/cn";
import { formatDateTime, formatPhone, priceRange, REVIEW_STATUS_META, STATUS_META } from "@/lib/format";
import { REQUEST_STATUSES, type RequestStatus, type ReviewStatus } from "@/lib/status";
import type { AdminData, AdminPriceItem, AdminRequest, AdminReview } from "@/lib/types";

type Tab = "requests" | "reviews" | "prices";
type Filter = "all" | RequestStatus;

export function AdminDashboard({ initial }: { initial: AdminData }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("requests");
  const [requests, setRequests] = useState(initial.requests);
  const [reviews, setReviews] = useState(initial.reviews);
  const [prices, setPrices] = useState(initial.prices);
  const [drafts, setDrafts] = useState<Record<number, Partial<AdminPriceItem>>>({});
  const [toast, setToast] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setRequests(initial.requests);
    setReviews(initial.reviews);
    setPrices(initial.prices);
    setDrafts({});
    setRefreshing(false);
  }, [initial]);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  function notify(kind: "ok" | "error", text: string) {
    setToast({ kind, text });
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 3200);
  }

  async function refresh() {
    setRefreshing(true);
    router.refresh();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  const pendingReviews = reviews.filter((r) => r.status === "pending").length;
  const newRequests = requests.filter((r) => r.status === "new").length;

  return (
    <div className="min-h-[80vh]">
      <div className="container-x py-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Панель управления</p>
            <h1 className="mt-1 font-display text-2xl font-bold text-ink">РемТех · диспетчерская</h1>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-secondary btn-sm" onClick={refresh} disabled={refreshing}>
              <RefreshCw className={cn("size-4", refreshing && "animate-spin")} />
              Обновить
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={logout}>
              <LogOut className="size-4" />
              Выйти
            </button>
          </div>
        </header>

        <nav className="mt-6 flex gap-1 overflow-x-auto rounded-2xl border border-line glass p-1 shadow-card" aria-label="Разделы панели">
          <TabButton active={tab === "requests"} onClick={() => setTab("requests")} icon={<Inbox className="size-4" />} label="Заявки" count={newRequests} />
          <TabButton active={tab === "reviews"} onClick={() => setTab("reviews")} icon={<MessageSquareText className="size-4" />} label="Отзывы" count={pendingReviews} />
          <TabButton active={tab === "prices"} onClick={() => setTab("prices")} icon={<Wrench className="size-4" />} label="Прайс-лист" />
        </nav>

        <div className="mt-6">
          {tab === "requests" && (
            <RequestsTab requests={requests} setRequests={setRequests} notify={notify} />
          )}
          {tab === "reviews" && (
            <ReviewsTab reviews={reviews} setReviews={setReviews} notify={notify} />
          )}
          {tab === "prices" && (
            <PricesTab prices={prices} setPrices={setPrices} drafts={drafts} setDrafts={setDrafts} notify={notify} />
          )}
        </div>
      </div>

      {toast && (
        <div
          role="status"
          className={cn(
            "animate-pop fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lift",
            toast.kind === "ok" ? "bg-success" : "bg-danger",
          )}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  count?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition",
        active ? "bg-navy text-white" : "text-ink-2 hover:bg-paper",
      )}
    >
      {icon}
      {label}
      {count ? (
        <span
          className={cn(
            "tnum ml-1 rounded-full px-1.5 py-0.5 text-[11px]",
            active ? "bg-brand text-white" : "bg-brand-soft text-brand-dark",
          )}
        >
          {count}
        </span>
      ) : null}
    </button>
  );
}

function RequestsTab({
  requests,
  setRequests,
  notify,
}: {
  requests: AdminRequest[];
  setRequests: (updater: (prev: AdminRequest[]) => AdminRequest[]) => void;
  notify: (kind: "ok" | "error", text: string) => void;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [statusDraft, setStatusDraft] = useState<RequestStatus>("new");
  const [noteDraft, setNoteDraft] = useState("");
  const [savingId, setSavingId] = useState<number | null>(null);

  const counts: Record<Filter, number> = {
    all: requests.length,
    new: requests.filter((r) => r.status === "new").length,
    in_progress: requests.filter((r) => r.status === "in_progress").length,
    done: requests.filter((r) => r.status === "done").length,
    cancelled: requests.filter((r) => r.status === "cancelled").length,
  };

  const filtered = requests.filter((r) => filter === "all" || r.status === filter);

  function toggle(request: AdminRequest) {
    if (expandedId === request.id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(request.id);
    setStatusDraft(request.status);
    setNoteDraft(request.adminNote);
  }

  async function save(request: AdminRequest) {
    setSavingId(request.id);
    const body: Record<string, string> = {};
    if (statusDraft !== request.status) body.status = statusDraft;
    if (noteDraft !== request.adminNote) body.adminNote = noteDraft;
    if (Object.keys(body).length === 0) {
      setSavingId(null);
      notify("ok", "Изменений нет");
      return;
    }
    try {
      const res = await fetch(`/api/admin/requests/${request.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => null)) as Partial<AdminRequest> & { error?: string } | null;
      if (!res.ok) throw new Error(data?.error ?? "Не удалось сохранить");
      setRequests((prev) =>
        prev.map((item) => (item.id === request.id ? { ...item, ...data, service: item.service } : item)),
      );
      notify("ok", `Заявка ${request.number} обновлена`);
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Не удалось сохранить");
    }
    setSavingId(null);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(["all", ...REQUEST_STATUSES] as Filter[]).map((key) => {
          const label = key === "all" ? "Все" : STATUS_META[key].label;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={cn(
                "cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition",
                filter === key ? "border-navy bg-navy text-white" : "border-line glass text-ink-2 hover:bg-paper",
              )}
            >
              {label}
              <span className={cn("tnum ml-1.5", filter === key ? "text-white/70" : "text-muted")}>{counts[key]}</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="card mt-4 flex flex-col items-center p-12 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-paper-2 text-muted">
            <Inbox className="size-6" />
          </span>
          <p className="mt-4 font-semibold text-ink">В этом разделе пока пусто</p>
          <p className="mt-1 text-sm text-muted">Новые заявки с сайта появятся здесь автоматически.</p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {filtered.map((request) => {
            const meta = STATUS_META[request.status];
            const expanded = expandedId === request.id;
            return (
              <article key={request.id} className={cn("card overflow-hidden transition", expanded && "ring-2 ring-brand/25")}>
                <button
                  type="button"
                  onClick={() => toggle(request)}
                  aria-expanded={expanded}
                  className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-paper/70"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                      <ApplianceIcon icon={request.service?.icon ?? "washer"} className="size-5" />
                    </span>
                    <div>
                      <div className="tnum font-display text-sm font-bold text-ink">{request.number}</div>
                      <div className="text-xs text-muted">
                        {request.name} · {formatDateTime(request.createdAt)}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm text-ink-2">
                      {request.service?.name ?? "Техника не указана"}
                      {request.brand ? ` · ${request.brand}` : ""}
                    </span>
                    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", meta.badge)}>
                      <span className={cn("size-1.5 rounded-full", meta.dot)} />
                      {meta.label}
                    </span>
                  </div>
                </button>

                {expanded && (
                  <div className="animate-pop border-t border-line bg-paper/60 px-5 py-5">
                    <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
                      <div>
                        <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
                          <Detail label="Телефон">
                            <a href={`tel:+${request.phone}`} className="text-brand-dark hover:underline">
                              {formatPhone(request.phone)}
                            </a>
                          </Detail>
                          <Detail label="Удобное время">{request.preferredTime || "—"}</Detail>
                          <Detail label="Бренд / модель">{request.brand || "—"}</Detail>
                          <Detail label="Адрес">{request.address || "—"}</Detail>
                          {request.symptom && (
                            <Detail label="Поломка" wide>
                              {request.symptom}
                            </Detail>
                          )}
                          <Detail label="Описание" wide>
                            {request.description || "—"}
                          </Detail>
                        </dl>

                        <div className="mt-5">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted">История</div>
                          <ol className="mt-2 space-y-2 border-l border-line pl-4">
                            {[...request.events].reverse().map((event) => {
                              const eventMeta = STATUS_META[event.status];
                              return (
                                <li key={event.id} className="relative text-sm">
                                  <span className={cn("absolute -left-[21px] top-1.5 size-2.5 rounded-full ring-4 ring-white", eventMeta.dot)} />
                                  <span className="font-semibold text-ink">{eventMeta.label}</span>
                                  {event.comment && <span className="text-muted"> — {event.comment}</span>}
                                  <span className="tnum ml-2 text-xs text-muted">{formatDateTime(event.createdAt)}</span>
                                </li>
                              );
                            })}
                          </ol>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-line glass p-4">
                        <label className="label" htmlFor={`status-${request.id}`}>
                          Статус заявки
                        </label>
                        <select
                          id={`status-${request.id}`}
                          className="input cursor-pointer"
                          value={statusDraft}
                          onChange={(e) => setStatusDraft(e.target.value as RequestStatus)}
                        >
                          {REQUEST_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {STATUS_META[status].label}
                            </option>
                          ))}
                        </select>
                        <label className="label mt-4" htmlFor={`note-${request.id}`}>
                          Комментарий для коллег
                        </label>
                        <textarea
                          id={`note-${request.id}`}
                          className="input min-h-[88px] resize-y"
                          rows={3}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="Например: мастер Михаил, договорились на 15:00, нужна запчасть со склада"
                        />
                        <button
                          type="button"
                          className="btn btn-primary mt-4 w-full"
                          onClick={() => save(request)}
                          disabled={savingId === request.id}
                        >
                          {savingId === request.id ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
                          Сохранить
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Detail({ label, wide, children }: { label: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn(wide && "col-span-2")}>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 leading-relaxed font-medium text-ink">{children}</dd>
    </div>
  );
}

function ReviewsTab({
  reviews,
  setReviews,
  notify,
}: {
  reviews: AdminReview[];
  setReviews: (updater: (prev: AdminReview[]) => AdminReview[]) => void;
  notify: (kind: "ok" | "error", text: string) => void;
}) {
  const [filter, setFilter] = useState<"all" | ReviewStatus>("all");
  const [busyId, setBusyId] = useState<number | null>(null);

  const sorted = [...reviews].sort((a, b) => {
    const order = { pending: 0, approved: 1, rejected: 2 } as const;
    return order[a.status] - order[b.status];
  });
  const filtered = sorted.filter((r) => filter === "all" || r.status === filter);

  async function setStatus(review: AdminReview, status: ReviewStatus) {
    setBusyId(review.id);
    try {
      const res = await fetch(`/api/admin/reviews/${review.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await res.json().catch(() => null)) as { status?: ReviewStatus; error?: string } | null;
      if (!res.ok) throw new Error(data?.error ?? "Не удалось обновить");
      setReviews((prev) => prev.map((item) => (item.id === review.id ? { ...item, status: data?.status ?? status } : item)));
      notify("ok", status === "approved" ? "Отзыв опубликован" : status === "rejected" ? "Отзыв отклонён" : "Отзыв возвращён на модерацию");
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Не удалось обновить");
    }
    setBusyId(null);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(["all", "pending", "approved", "rejected"] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={cn(
              "cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition",
              filter === key ? "border-navy bg-navy text-white" : "border-line glass text-ink-2 hover:bg-paper",
            )}
          >
            {key === "all" ? "Все" : REVIEW_STATUS_META[key].label}
            <span className={cn("tnum ml-1.5", filter === key ? "text-white/70" : "text-muted")}>
              {key === "all" ? reviews.length : reviews.filter((r) => r.status === key).length}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {filtered.map((review) => {
          const meta = REVIEW_STATUS_META[review.status];
          const busy = busyId === review.id;
          return (
            <article key={review.id} className={cn("card p-5", review.status === "pending" && "ring-2 ring-warn/20")}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Stars value={review.rating} size="size-3.5" />
                    <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold", meta.badge)}>{meta.label}</span>
                  </div>
                  <div className="mt-2 text-sm font-semibold text-ink">
                    {review.name}
                    {review.city ? ` · ${review.city}` : ""}
                    <span className="ml-2 font-normal text-muted">{formatDateTime(review.createdAt)}</span>
                  </div>
                  {review.serviceName && <div className="text-xs text-muted">Ремонт: {review.serviceName.toLowerCase()}</div>}
                </div>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-ink">«{review.text}»</p>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                {review.status !== "approved" && (
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => setStatus(review, "approved")} disabled={busy}>
                    Опубликовать
                  </button>
                )}
                {review.status !== "rejected" && (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setStatus(review, "rejected")} disabled={busy}>
                    Отклонить
                  </button>
                )}
                {review.status !== "pending" && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus(review, "pending")} disabled={busy}>
                    На модерацию
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function PricesTab({
  prices,
  setPrices,
  drafts,
  setDrafts,
  notify,
}: {
  prices: AdminData["prices"];
  setPrices: (updater: (prev: AdminData["prices"]) => AdminData["prices"]) => void;
  drafts: Record<number, Partial<AdminPriceItem>>;
  setDrafts: (updater: (prev: Record<number, Partial<AdminPriceItem>>) => Record<number, Partial<AdminPriceItem>>) => void;
  notify: (kind: "ok" | "error", text: string) => void;
}) {
  const [savingId, setSavingId] = useState<number | null>(null);

  function draftFor(item: AdminPriceItem): AdminPriceItem {
    return { ...item, ...(drafts[item.id] ?? {}) };
  }

  function edit(item: AdminPriceItem, patch: Partial<AdminPriceItem>) {
    setDrafts((prev) => ({ ...prev, [item.id]: { ...(prev[item.id] ?? {}), ...patch } }));
  }

  async function save(item: AdminPriceItem) {
    const draft = draftFor(item);
    const priceMin = Math.max(0, Math.round(Number(draft.priceMin) || 0));
    const priceMax = Math.max(priceMin, Math.round(Number(draft.priceMax) || 0));
    setSavingId(item.id);
    try {
      const res = await fetch(`/api/admin/prices/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: draft.name.trim(), priceMin, priceMax }),
      });
      const data = (await res.json().catch(() => null)) as Partial<AdminPriceItem> & { error?: string } | null;
      if (!res.ok) throw new Error(data?.error ?? "Не удалось сохранить");
      setPrices((prev) =>
        prev.map((group) => ({
          ...group,
          items: group.items.map((row) => (row.id === item.id ? { ...row, ...data } : row)),
        })),
      );
      setDrafts((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
      notify("ok", `«${data?.name ?? draft.name}» — цена обновлена`);
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Не удалось сохранить");
    }
    setSavingId(null);
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">
        Цены публикуются на сайте сразу после сохранения. Для позиции «Диагностика» укажите 0 — на сайте она показывается как «Бесплатно».
      </p>
      {prices.map((group) => (
        <section key={group.service.id} className="card overflow-hidden">
          <header className="flex items-center gap-3 border-b border-line bg-paper px-5 py-3">
            <span className="grid size-9 place-items-center rounded-lg bg-brand-soft text-brand">
              <ApplianceIcon icon={group.service.icon} className="size-4.5" />
            </span>
            <h2 className="font-display text-sm font-semibold text-ink">{group.service.name}</h2>
            <span className="ml-auto text-xs text-muted">{group.items.length} позиций</span>
          </header>
          <div className="divide-y divide-line">
            {group.items.map((item) => {
              const draft = draftFor(item);
              const dirty = JSON.stringify(drafts[item.id] ?? {}) !== "{}";
              const busy = savingId === item.id;
              return (
                <div key={item.id} className="grid items-center gap-2 px-5 py-3 md:grid-cols-[1fr_120px_120px_auto]">
                  <input
                    className="input px-3 py-2 text-sm"
                    value={draft.name}
                    onChange={(e) => edit(item, { name: e.target.value })}
                    aria-label="Название работы"
                  />
                  <input
                    type="number"
                    min={0}
                    className="input tnum px-3 py-2 text-sm"
                    value={draft.priceMin}
                    onChange={(e) => edit(item, { priceMin: Number(e.target.value) })}
                    aria-label="Цена от"
                  />
                  <input
                    type="number"
                    min={0}
                    className="input tnum px-3 py-2 text-sm"
                    value={draft.priceMax}
                    onChange={(e) => edit(item, { priceMax: Number(e.target.value) })}
                    aria-label="Цена до"
                  />
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => save(item)}
                    disabled={busy || !dirty}
                  >
                    {busy ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                    Сохранить
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
