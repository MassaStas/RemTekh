"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SearchX } from "lucide-react";
import { ApplianceIcon } from "@/components/ApplianceIcon";
import { cn } from "@/lib/cn";
import { priceRange } from "@/lib/format";
import type { PriceListEntry } from "@/lib/types";

export function PriceExplorer({ data }: { data: PriceListEntry[] }) {
  const [query, setQuery] = useState("");
  const [slug, setSlug] = useState("all");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data
      .filter((group) => slug === "all" || group.service.slug === slug)
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) => !q || item.name.toLowerCase().includes(q) || group.service.name.toLowerCase().includes(q),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [data, query, slug]);

  const shown = groups.reduce((count, group) => count + group.items.length, 0);

  return (
    <div>
      <div className="rounded-card border border-line glass p-4 shadow-card sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            className="input pl-10"
            placeholder="Поиск по работам: замена ТЭНа, подшипники, чистка…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Поиск по прайс-листу"
          />
        </div>
        <div className="mt-3 -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          <button
            type="button"
            onClick={() => setSlug("all")}
            className={cn(
              "shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition",
              slug === "all" ? "border-navy bg-navy text-white" : "border-line glass text-ink-2 hover:border-line-2 hover:bg-paper",
            )}
          >
            Вся техника
          </button>
          {data.map((group) => (
            <button
              key={group.service.slug}
              type="button"
              onClick={() => setSlug(group.service.slug)}
              className={cn(
                "shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition",
                slug === group.service.slug
                  ? "border-navy bg-navy text-white"
                  : "border-line glass text-ink-2 hover:border-line-2 hover:bg-paper",
              )}
            >
              {group.service.name}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-sm text-muted" aria-live="polite">
        Показано {shown} {plural(shown)} в {groups.length} {pluralGroups(groups.length)}
      </p>

      {groups.length === 0 ? (
        <div className="card mt-4 flex flex-col items-center p-10 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-paper-2 text-muted">
            <SearchX className="size-6" />
          </span>
          <p className="mt-4 font-semibold text-ink">Ничего не нашлось</p>
          <p className="mt-1 text-sm text-muted">Попробуйте другое слово или позвоните нам — назовём цену по телефону.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm mt-5"
            onClick={() => {
              setQuery("");
              setSlug("all");
            }}
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {groups.map((group) => (
            <section key={group.service.id} className="card overflow-hidden">
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                    <ApplianceIcon icon={group.service.icon} className="size-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-[15px] font-semibold text-ink">{group.service.name}</h2>
                    <p className="text-xs text-muted">гарантия до {group.service.warrantyMonths} месяцев</p>
                  </div>
                </div>
                <Link href={`/services/${group.service.slug}`} className="text-sm font-semibold text-brand-dark hover:underline">
                  Об услуге
                </Link>
              </header>
              <div className="px-5 py-2 sm:px-6">
                <div className="hidden grid-cols-[1fr_auto_auto] gap-6 py-3 sm:grid">
                  <span className="table-th">Вид работы</span>
                  <span className="table-th text-right">Цена</span>
                  <span className="table-th w-[92px] text-right">Гарантия</span>
                </div>
                <ul className="divide-y divide-line">
                  {group.items.map((item) => (
                    <li key={item.id} className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-3 sm:grid-cols-[1fr_auto_auto] sm:gap-6">
                      <span className="text-[15px] text-ink">{item.name}</span>
                      <span className="tnum text-right text-[15px] font-semibold text-ink">
                        {priceRange(item.priceMin, item.priceMax)}
                      </span>
                      <span className="hidden w-[92px] text-right text-sm text-muted sm:block">
                        {item.priceMax === 0 ? "—" : `${item.warrantyMonths} мес`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function plural(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "позиция";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "позиции";
  return "позиций";
}

function pluralGroups(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "разделе";
  return "разделах";
}
