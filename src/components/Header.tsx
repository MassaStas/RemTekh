"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Phone, Wrench, X } from "lucide-react";
import { ApplianceIcon } from "@/components/ApplianceIcon";
import { CATALOG, COMPANY } from "@/lib/catalog";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/#services", label: "Услуги" },
  { href: "/prices", label: "Цены" },
  { href: "/#diagnose", label: "Калькулятор" },
  { href: "/#steps", label: "Этапы" },
  { href: "/reviews", label: "Отзывы" },
  { href: "/contacts", label: "Контакты" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-white/10 bg-navy/80 text-[13px] text-white/80 backdrop-blur-xl">
        <div className="container-x flex h-9 items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-[#3fd08c]" />
            </span>
            <span className="hidden sm:inline">Сейчас на линии 12 мастеров · выезд по Москве и МО</span>
            <span className="sm:hidden">12 мастеров на линии</span>
          </div>
          <div className="hidden items-center gap-5 md:flex">
            <span>{COMPANY.hours}</span>
            <a
              href={COMPANY.phoneHref}
              className="font-semibold text-white transition hover:text-white/80"
            >
              {COMPANY.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-white/50 bg-white/50 backdrop-blur-2xl">
        <div className="container-x flex h-16 items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3" aria-label="РемТех — на главную">
            <span className="grid size-10 place-items-center rounded-xl bg-brand text-white shadow-glow">
              <Wrench className="size-5" strokeWidth={2.2} />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[17px] font-bold tracking-tight text-ink">
                РемТех
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                сервис ремонта техники
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 xl:flex 2xl:gap-1" aria-label="Основная навигация">
            <div className="group relative">
              <Link
                href="/#services"
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-[15px] font-medium text-ink-2 transition hover:bg-paper-2 hover:text-ink"
              >
                Услуги
                <ChevronDown className="size-4 transition duration-200 group-hover:rotate-180" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="glass-strong w-[560px] rounded-2xl p-3 shadow-lift">
                  <div className="grid grid-cols-2 gap-1">
                    {CATALOG.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition hover:bg-brand-tint hover:text-brand-dark"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                          <ApplianceIcon icon={service.icon} className="size-[18px]" />
                        </span>
                        {service.name}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/prices"
                    className="mt-2 flex items-center justify-between rounded-xl bg-paper px-4 py-3 text-sm font-semibold text-ink transition hover:bg-paper-2"
                  >
                    Полный прайс-лист
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
            {NAV.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex whitespace-nowrap rounded-lg px-2.5 py-2 text-[14px] font-medium transition hover:bg-white/70 hover:text-ink 2xl:px-3 2xl:text-[15px]",
                  isActive(item.href) ? "text-brand-dark" : "text-ink-2",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contacts#booking" className="btn btn-primary hidden sm:inline-flex">
              Вызвать мастера
            </Link>
            <button
              type="button"
              className="btn btn-secondary px-3 xl:hidden"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="glass-strong animate-pop border-t border-white/50 xl:hidden">
            <nav className="container-x flex flex-col gap-1 py-4" aria-label="Мобильная навигация">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-3 text-base font-semibold text-ink transition hover:bg-paper-2"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 border-t border-line pt-4">
                <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Виды техники
                </p>
                <div className="mt-2 grid grid-cols-2 gap-1">
                  {CATALOG.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ink-2 transition hover:bg-paper-2"
                    >
                      <ApplianceIcon icon={service.icon} className="size-4 text-brand" />
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-3 px-3 pb-2">
                <a href={COMPANY.phoneHref} className="flex items-center gap-2 text-lg font-bold text-ink">
                  <Phone className="size-5 text-brand" />
                  {COMPANY.phone}
                </a>
                <Link href="/contacts#booking" className="btn btn-primary btn-lg">
                  Вызвать мастера
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
