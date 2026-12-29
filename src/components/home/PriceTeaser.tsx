import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { ApplianceIcon } from "@/components/ApplianceIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { rub } from "@/lib/format";
import type { PriceListEntry } from "@/lib/types";

export function PriceTeaser({ priceList }: { priceList: PriceListEntry[] }) {
  const groups = priceList.slice(0, 3);

  return (
    <section className="py-16 lg:py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Цены"
            title="Стоимость популярных ремонтов"
            text="Указан диапазон «под ключ» — с работой мастера и запчастью. Точную цену назовём после диагностики."
          />
          <Link href="/prices" className="btn btn-secondary">
            Полный прайс-лист
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {groups.map((group) => (
            <article key={group.service.id} className="card flex flex-col p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                  <ApplianceIcon icon={group.service.icon} className="size-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-display text-[15px] font-semibold text-ink">{group.service.name}</h3>
                  <div className="text-xs text-muted">ремонт от {rub(group.service.fromPrice)}</div>
                </div>
              </div>
              <ul className="mt-5 divide-y divide-line">
                {group.items
                  .filter((item) => item.priceMax > 0)
                  .slice(0, 5)
                  .map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                      <span className="text-ink-2">{item.name}</span>
                      <span className="tnum shrink-0 font-semibold text-ink">{rub(item.priceMin)}–{rub(item.priceMax)}</span>
                    </li>
                  ))}
              </ul>
              <Link
                href={`/services/${group.service.slug}`}
                className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-brand-dark transition hover:gap-2"
              >
                Все цены на ремонт
                <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-line glass px-5 py-4 text-sm text-ink-2">
          <span className="flex items-center gap-2">
            <CircleCheck className="size-4 text-success" />
            Диагностика бесплатна при ремонте
          </span>
          <span className="flex items-center gap-2">
            <CircleCheck className="size-4 text-success" />
            Гарантия до 12 месяцев по квитанции
          </span>
          <span className="flex items-center gap-2">
            <CircleCheck className="size-4 text-success" />
            Оплата после проверки техники
          </span>
        </div>
      </div>
    </section>
  );
}
