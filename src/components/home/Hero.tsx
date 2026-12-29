import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, CircleCheck, ShieldCheck, Wallet } from "lucide-react";
import { BRANDS_MARQUEE } from "@/lib/catalog";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_5%,rgba(228,87,30,0.12),transparent)]" />
      <div className="container-x relative grid items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-line glass px-3.5 py-1.5 text-[13px] font-medium text-ink-2 shadow-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#3fd08c] opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-[#3fd08c]" />
            </span>
            Сейчас на линии 12 мастеров · средний выезд 47 минут
          </div>

          <h1 className="mt-6 font-display text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-ink">
            Ремонт бытовой техники{" "}
            <span className="text-brand">на дому за 24 часа</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
            Приезжаем через 1–2 часа, диагностируем бесплатно и даём гарантию до 12 месяцев.
            Ремонтируем холодильники, стиральные машины, плиты, кондиционеры и другую технику —
            от Atlant до Miele.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contacts#booking" className="btn btn-primary btn-lg">
              Вызвать мастера
            </Link>
            <a href="#diagnose" className="btn btn-secondary btn-lg">
              Рассчитать стоимость
            </a>
          </div>

          <ul className="mt-8 grid gap-3 text-[14px] font-medium text-ink-2 sm:grid-cols-3">
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-5 shrink-0 text-brand" />
              Гарантия до 12 месяцев
            </li>
            <li className="flex items-center gap-2">
              <BadgeCheck className="size-5 shrink-0 text-brand" />
              Диагностика — 0 ₽ при ремонте
            </li>
            <li className="flex items-center gap-2">
              <Wallet className="size-5 shrink-0 text-brand" />
              Оплата после ремонта
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up pb-6 [animation-delay:120ms] lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-lift">
            <Image
              src="/images/hero.jpg"
              alt="Мастер ремонтирует стиральную машину на дому"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>

          <div className="glass-strong absolute -right-2 top-6 w-[228px] rounded-2xl p-4 shadow-lift sm:-right-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
              Заявка RT-48213
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-success">
              <CircleCheck className="size-4" />
              Завершена за 2 часа
            </div>
            <div className="mt-2 text-sm leading-snug text-ink">
              Стиральная машина LG — замена ТЭНа
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-sm">
              <span className="text-muted">Стоимость</span>
              <span className="tnum font-display font-bold text-ink">3 200 ₽</span>
            </div>
          </div>

          <div className="glass-dark absolute bottom-0 left-4 flex items-center gap-3 rounded-2xl px-4 py-3 text-white shadow-lift sm:left-8">
            <ShieldCheck className="size-6 text-[#ff9a6b]" />
            <div className="leading-tight">
              <div className="text-sm font-semibold">Гарантия 12 месяцев</div>
              <div className="text-xs text-white/60">по квитанции на работы и запчасти</div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-band border-y">
        <div className="container-x flex items-center gap-6 py-4">
          <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            Ремонтируем бренды
          </span>
          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max animate-marquee gap-8 hover:[animation-play-state:paused]">
              {[...BRANDS_MARQUEE, ...BRANDS_MARQUEE].map((brand, index) => (
                <span key={`${brand}-${index}`} className="font-display text-sm font-semibold whitespace-nowrap text-ink/60">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
