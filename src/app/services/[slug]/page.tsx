import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  Clock,
  MapPin,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { ApplianceIcon } from "@/components/ApplianceIcon";
import { BookingForm } from "@/components/BookingForm";
import { CtaBand } from "@/components/CtaBand";
import { getServiceBySlug, getServices } from "@/lib/data";
import { priceRange, rub } from "@/lib/format";

export const dynamic = "force-dynamic";

const GENITIVE: Record<string, string> = {
  holodilnik: "холодильников",
  "stiralnaya-mashina": "стиральных машин",
  "posudomoechnaya-mashina": "посудомоечных машин",
  "duhovka-plita": "духовок и плит",
  mikrovolnovka: "микроволновок",
  kofemashina: "кофемашин",
  televizor: "телевизоров",
  kondicioner: "кондиционеров",
  pylesos: "пылесосов",
  vodonagrevatel: "водонагревателей",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = await getServiceBySlug(slug);
  if (!detail) return { title: "Услуга не найдена" };
  return {
    title: `Ремонт ${GENITIVE[slug] ?? detail.service.name.toLowerCase()}`,
    description: detail.service.description,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [detail, services] = await Promise.all([getServiceBySlug(slug), getServices()]);
  if (!detail) notFound();

  const { service, brands, symptoms, priceItems } = detail;
  const title = `Ремонт ${GENITIVE[slug] ?? service.name.toLowerCase()}`;
  const others = services.filter((item) => item.slug !== slug && item.popular).slice(0, 4);

  return (
    <>
      <section className="glass-band relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_100%_0%,rgba(228,87,30,0.14),transparent)]" />
        <div className="container-x relative py-10 lg:py-16">
          <nav className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted" aria-label="Хлебные крошки">
            <Link href="/" className="transition hover:text-ink">
              Главная
            </Link>
            <ChevronRight className="size-3.5" />
            <Link href="/#services" className="transition hover:text-ink">
              Услуги
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-ink">{service.name}</span>
          </nav>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
                <ApplianceIcon icon={service.icon} className="size-7" />
              </span>
              <h1 className="mt-5 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight text-ink">
                {title} в Москве и области
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{service.description}</p>

              <dl className="mt-6 grid max-w-lg grid-cols-3 gap-4">
                <div className="rounded-2xl border border-line bg-paper px-4 py-3">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">Ремонт от</dt>
                  <dd className="tnum mt-1 font-display text-lg font-bold text-ink">{rub(service.fromPrice)}</dd>
                </div>
                <div className="rounded-2xl border border-line bg-paper px-4 py-3">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">Срок</dt>
                  <dd className="mt-1 font-display text-lg font-bold text-ink">{service.repairTime}</dd>
                </div>
                <div className="rounded-2xl border border-line bg-paper px-4 py-3">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">Гарантия</dt>
                  <dd className="mt-1 font-display text-lg font-bold text-ink">{service.warrantyMonths} мес</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#booking" className="btn btn-primary btn-lg">
                  Вызвать мастера
                </a>
                <a href="#prices" className="btn btn-secondary btn-lg">
                  Посмотреть цены
                </a>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-lift">
                <Image
                  src="/images/master.jpg"
                  alt="Мастер сервиса РемТех с инструментом"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 45vw, 0px"
                  priority
                />
              </div>
              <div className="glass-strong absolute -bottom-5 left-6 rounded-2xl px-5 py-3 shadow-lift">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted">На месте</div>
                <div className="font-display text-lg font-bold text-ink">92 % ремонтов</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div>
            {brands.length > 0 && (
              <>
                <h2 className="font-display text-xl font-bold text-ink">Ремонтируем бренды</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {brands.map((brand) => (
                    <span key={brand} className="chip">
                      {brand}
                    </span>
                  ))}
                </div>
              </>
            )}

            <div id="symptoms" className="mt-10 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-ink">Типичные поломки и стоимость</h2>
              <ul className="mt-4 divide-y divide-line rounded-card border border-line glass shadow-card">
                {symptoms.map((symptom) => (
                  <li
                    key={symptom.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition hover:bg-brand-tint/60"
                  >
                    <div className="flex items-center gap-3">
                      <Wrench className="size-4 shrink-0 text-brand" />
                      <span className="text-[15px] text-ink">{symptom.name}</span>
                    </div>
                    <div className="flex items-center gap-5">
                      <span className="tnum font-semibold text-ink">{priceRange(symptom.priceMin, symptom.priceMax)}</span>
                      <Link
                        href={`/contacts?service=${slug}&symptom=${encodeURIComponent(symptom.name)}#booking`}
                        className="text-sm font-semibold text-brand-dark hover:underline"
                      >
                        Вызвать
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div id="prices" className="mt-10 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-ink">Прайс-лист на ремонт</h2>
              <div className="mt-4 overflow-hidden rounded-card border border-line glass shadow-card">
                <div className="hidden grid-cols-[1fr_auto_auto] gap-6 border-b border-line bg-paper px-5 py-3 sm:grid">
                  <span className="table-th pb-0">Вид работы</span>
                  <span className="table-th pb-0 text-right">Цена</span>
                  <span className="table-th pb-0 text-right">Гарантия</span>
                </div>
                <ul className="divide-y divide-line px-5">
                  {priceItems.map((item) => (
                    <li
                      key={item.id}
                      className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-3 sm:grid-cols-[1fr_auto_auto] sm:gap-6"
                    >
                      <span className="text-[15px] text-ink">{item.name}</span>
                      <span className="tnum text-right font-semibold text-ink">
                        {priceRange(item.priceMin, item.priceMax)}
                      </span>
                      <span className="hidden text-right text-sm text-muted sm:block">
                        {item.priceMax === 0 ? "—" : `${item.warrantyMonths} мес`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                В цену включены работа мастера и стандартная запчасть. Точная стоимость зависит от модели
                и уточняется после диагностики — до начала работ.
              </p>
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6">
              <h2 className="font-display text-lg font-bold text-ink">Как проходит ремонт</h2>
              <ul className="mt-4 space-y-4 text-sm text-ink-2">
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>Мастер приезжает за 47 минут или к выбранному времени.</span>
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>Диагностируем на месте и сразу называем точную цену.</span>
                </li>
                <li className="flex gap-3">
                  <Truck className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>Нужную запчасть привезём за 1–2 дня, если её нет в машине мастера.</span>
                </li>
                <li className="flex gap-3">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>Проверяем технику вместе с вами и выдаём квитанцию с гарантией.</span>
                </li>
              </ul>
              <a href="#booking" className="btn btn-primary mt-5 w-full">
                Записаться на ремонт
              </a>
            </div>
            <div className="glass-dark rounded-card p-6 text-white">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">Гарантия</div>
              <div className="mt-1 font-display text-2xl font-bold">{service.warrantyMonths} месяцев</div>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                На работы и запчасти. Если за это время поломка повторится — устраним бесплатно.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section id="booking" className="glass-band scroll-mt-24 border-y py-12 lg:py-16">
        <div className="container-x max-w-3xl">
          <div className="mb-6 text-center">
            <p className="eyebrow">Заявка на ремонт</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink">
              Вызвать мастера по ремонту: {service.name.toLowerCase()}
            </h2>
          </div>
          <BookingForm defaultService={slug} />
        </div>
      </section>

      {others.length > 0 && (
        <section className="py-12 lg:py-16">
          <div className="container-x">
            <h2 className="font-display text-xl font-bold text-ink">Также ремонтируем</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((item) => (
                <Link
                  key={item.id}
                  href={`/services/${item.slug}`}
                  className="group flex items-center gap-3 rounded-card border border-line glass p-4 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                    <ApplianceIcon icon={item.icon} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-ink">{item.name}</span>
                    <span className="block text-xs text-muted">от {rub(item.fromPrice)}</span>
                  </span>
                  <ArrowRight className="size-4 text-brand transition group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
