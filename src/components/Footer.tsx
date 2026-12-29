import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Wrench } from "lucide-react";
import { CATALOG, COMPANY } from "@/lib/catalog";

const NAV = [
  { href: "/", label: "Главная" },
  { href: "/prices", label: "Цены" },
  { href: "/reviews", label: "Отзывы" },
  { href: "/contacts", label: "Контакты" },
  { href: "/track", label: "Статус заявки" },
  { href: "/github", label: "Залить на GitHub" },
  { href: "/privacy", label: "Политика конфиденциальности" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-navy/80 text-white/75 backdrop-blur-2xl">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-brand text-white">
              <Wrench className="size-5" strokeWidth={2.2} />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[17px] font-bold tracking-tight text-white">
                РемТех
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">
                сервис ремонта техники
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Ремонтируем бытовую технику на дому в Москве и Московской области с {COMPANY.since} года.
            Работаем честно: называем цену до начала работ и даём гарантию по квитанции.
          </p>
          <a
            href={COMPANY.phoneHref}
            className="mt-6 block font-display text-2xl font-bold text-white transition hover:text-brand"
          >
            {COMPANY.phone}
          </a>
          <p className="mt-1 text-sm text-white/60">{COMPANY.hours}</p>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
            Навигация
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
            Услуги
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CATALOG.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="transition hover:text-white">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
            Контакты
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
              <span>
                {COMPANY.address}
                <br />
                <span className="text-white/60">{COMPANY.metro}</span>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="size-4 shrink-0 text-brand" />
              {COMPANY.hours}
            </li>
            <li>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2.5 transition hover:text-white">
                <Mail className="size-4 shrink-0 text-brand" />
                {COMPANY.email}
              </a>
            </li>
            <li>
              <a href={COMPANY.phoneHref} className="flex items-center gap-2.5 transition hover:text-white">
                <Phone className="size-4 shrink-0 text-brand" />
                {COMPANY.phone}
              </a>
            </li>
          </ul>
          <Link href="/contacts#booking" className="btn btn-primary btn-sm mt-6">
            Вызвать мастера
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {COMPANY.name} · ИП Смирнов А. В. · ИНН 770123456789 · ОГРНИП 309774600123456</span>
          <Link href="/admin" className="transition hover:text-white/80">
            Для сотрудников
          </Link>
        </div>
      </div>
    </footer>
  );
}
