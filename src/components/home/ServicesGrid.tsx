import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { ApplianceIcon } from "@/components/ApplianceIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ServiceRow } from "@/db/schema";
import { rub } from "@/lib/format";

function ServiceCard({ service }: { service: ServiceRow }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col rounded-card border border-line glass p-5 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-lift"
    >
      {service.popular && (
        <span className="absolute right-4 top-4 rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand-dark">
          Популярное
        </span>
      )}
      <span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand transition duration-200 group-hover:bg-brand group-hover:text-white">
        <ApplianceIcon icon={service.icon} className="size-6" />
      </span>
      <h3 className="mt-4 font-display text-[15px] font-semibold text-ink">{service.name}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{service.description}</p>
      <div className="mt-auto flex items-end justify-between gap-2 pt-4">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-muted">Ремонт от</div>
          <div className="tnum font-display text-base font-bold text-ink">{rub(service.fromPrice)}</div>
        </div>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-dark opacity-0 transition duration-200 group-hover:opacity-100">
          Подробнее
          <ArrowRight className="size-4" />
        </span>
      </div>
      <div className="mt-3 flex items-center gap-1.5 border-t border-line pt-3 text-xs text-muted">
        <Clock className="size-3.5" />
        {service.repairTime} · гарантия {service.warrantyMonths} мес
      </div>
    </Link>
  );
}

export function ServicesGrid({ services }: { services: ServiceRow[] }) {
  return (
    <section id="services" className="scroll-mt-24 glass py-16 lg:py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Услуги"
            title="Ремонтируем любую бытовую технику"
            text="Выберите тип техники — покажем типичные поломки, цены и сроки ремонта."
          />
          <Link href="/prices" className="btn btn-secondary">
            Полный прайс-лист
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
