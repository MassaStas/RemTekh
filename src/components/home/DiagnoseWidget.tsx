"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck, Wrench } from "lucide-react";
import { ApplianceIcon } from "@/components/ApplianceIcon";
import { cn } from "@/lib/cn";
import { priceRange } from "@/lib/format";
import type { SymptomOption } from "@/lib/data";

export interface DiagnoseService {
  slug: string;
  name: string;
  icon: string;
  fromPrice: number;
  repairTime: string;
  warrantyMonths: number;
}

export function DiagnoseWidget({
  services,
  symptoms,
}: {
  services: DiagnoseService[];
  symptoms: Record<string, SymptomOption[]>;
}) {
  const [slug, setSlug] = useState(services[0]?.slug ?? "");
  const [symptomName, setSymptomName] = useState<string | null>(null);

  const service = services.find((item) => item.slug === slug);
  const list = useMemo(() => (slug ? symptoms[slug] ?? [] : []), [slug, symptoms]);
  const selected = list.find((item) => item.name === symptomName) ?? null;

  const pickService = (next: string) => {
    setSlug(next);
    setSymptomName(null);
  };

  return (
    <section
      id="diagnose"
      className="relative scroll-mt-24 overflow-hidden border-y border-white/10 bg-navy/75 py-16 text-white backdrop-blur-2xl lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-brand/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-32 size-[26rem] rounded-full bg-info/30 blur-3xl" />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="eyebrow text-[#ff9a6b]">Калькулятор ремонта</p>
            <h2 className="mt-3 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-tight">
              Узнайте стоимость ремонта за 30 секунд
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
              Выберите технику и поломку — покажем реальный диапазон цен из нашего прайса и срок ремонта.
            </p>

            <div className="mt-8">
              <p className="text-sm font-semibold text-white/90">1. Что сломалось?</p>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
                {services.map((item) => {
                  const active = item.slug === slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => pickService(item.slug)}
                      aria-pressed={active}
                      className={cn(
                        "flex cursor-pointer flex-col items-center gap-2 rounded-xl border px-2 py-3 text-[12px] font-medium transition duration-200",
                        active
                          ? "border-brand bg-brand text-white shadow-glow"
                          : "border-white/10 bg-white/5 text-white/80 hover:bg-white/10",
                      )}
                    >
                      <ApplianceIcon icon={item.icon} className="size-6" />
                      <span className="text-center leading-tight">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7">
              <p className="text-sm font-semibold text-white/90">2. Что случилось?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {list.map((item) => {
                  const active = item.name === symptomName;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSymptomName(item.name)}
                      aria-pressed={active}
                      className={cn(
                        "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition duration-200",
                        active
                          ? "border-white glass text-navy"
                          : "border-white/15 bg-white/5 text-white/85 hover:bg-white/10",
                      )}
                    >
                      {item.name}
                    </button>
                  );
                })}
                {list.length === 0 && <p className="text-sm text-white/60">Выберите тип техники</p>}
              </div>
            </div>
          </div>

          <div className="lg:pt-8">
            <div className="glass-strong sticky top-28 rounded-[24px] p-6 text-ink shadow-lift sm:p-8">
              {service && (
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                    <ApplianceIcon icon={service.icon} className="size-6" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-muted">Ремонт</div>
                    <div className="truncate font-semibold text-ink">{service.name}</div>
                  </div>
                </div>
              )}

              {selected ? (
                <div className="animate-pop">
                  <div className="mt-6 rounded-2xl bg-paper p-5">
                    <div className="text-xs font-medium text-muted">{selected.name}</div>
                    <div className="tnum mt-2 font-display text-2xl font-bold text-ink sm:text-[28px]">
                      {priceRange(selected.priceMin, selected.priceMax)}
                    </div>
                    <div className="mt-1 text-xs text-muted">с работой мастера и запчастью</div>
                  </div>
                  <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-start gap-2">
                      <Clock className="mt-0.5 size-4 shrink-0 text-brand" />
                      <div>
                        <dt className="text-xs text-muted">Срок ремонта</dt>
                        <dd className="font-semibold text-ink">{service?.repairTime}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand" />
                      <div>
                        <dt className="text-xs text-muted">Гарантия</dt>
                        <dd className="font-semibold text-ink">{service?.warrantyMonths} месяцев</dd>
                      </div>
                    </div>
                  </dl>
                  <p className="mt-4 text-xs leading-relaxed text-muted">
                    Точная цена зависит от модели и стоимости запчасти. Диагностика бесплатна при ремонте —
                    мастер назовёт итоговую сумму до начала работ.
                  </p>
                  <Link
                    href={`/contacts?service=${slug}&symptom=${encodeURIComponent(selected.name)}#booking`}
                    className="btn btn-primary btn-lg mt-5 w-full"
                  >
                    Вызвать мастера
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-line-2 p-8 text-center">
                  <Wrench className="mx-auto size-8 text-line-2" />
                  <p className="mt-3 font-semibold text-ink">Выберите поломку</p>
                  <p className="mt-1 text-sm text-muted">
                    Здесь появится стоимость и срок ремонта из нашего прайса.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
