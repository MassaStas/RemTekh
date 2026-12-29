import Image from "next/image";
import { BadgeCheck, ClipboardList, Package, ShieldCheck, Truck, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  {
    n: "01",
    icon: ClipboardList,
    title: "Заявка за 2 минуты",
    text: "Оставьте заявку на сайте или позвоните. Диспетчер уточнит модель и поломку, назовёт предварительную стоимость.",
  },
  {
    n: "02",
    icon: Truck,
    title: "Выезд и диагностика",
    text: "Мастер приезжает за 47 минут или к удобному времени. Диагностика бесплатна, если вы продолжаете ремонт.",
  },
  {
    n: "03",
    icon: Wrench,
    title: "Ремонт в тот же день",
    text: "92 % поломок устраняем на дому — мастера возят ходовые запчасти. Перед заменой согласуем цену.",
  },
  {
    n: "04",
    icon: ShieldCheck,
    title: "Проверка и гарантия",
    text: "Проверяем технику вместе с вами и выдаём квитанцию с гарантийным сроком до 12 месяцев.",
  },
];

const FACTS = [
  {
    icon: Wrench,
    title: "Мастера с опытом от 5 лет",
    text: "Аттестация по электрике и газу, ежегодное обучение у производителей техники.",
  },
  {
    icon: Package,
    title: "Свой склад запчастей",
    text: "4 800+ позиций в наличии: оригинальные детали и сертифицированные аналоги.",
  },
  {
    icon: BadgeCheck,
    title: "Цена не меняется на месте",
    text: "Стоимость согласовывается до начала работ. Никаких скрытых доплат — всё в квитанции.",
  },
];

const STATS = [
  { value: "17", label: "лет опыта" },
  { value: "26 000+", label: "выполненных ремонтов" },
  { value: "92 %", label: "ремонтируем на дому" },
  { value: "4,9", label: "средняя оценка клиентов" },
];

export function StepsSection() {
  return (
    <section id="steps" className="scroll-mt-24 py-16 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Как мы работаем"
          title="От заявки до работающей техники — за один день"
          text="Прозрачный процесс без сюрпризов: цена и срок известны до начала работ."
        />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.n}
                className="relative rounded-card border border-line glass p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" />
                  </span>
                  <span className="tnum font-display text-3xl font-bold text-line-2">{step.n}</span>
                </div>
                <h3 className="mt-5 font-display text-[15px] font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="glass py-16 lg:py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative pb-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-lift">
            <Image
              src="/images/workshop.jpg"
              alt="Мастер диагностирует плату управления стиральной машины"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="absolute bottom-0 right-4 rounded-2xl border border-line glass p-4 shadow-lift sm:right-8">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted">Склад запчастей</div>
            <div className="tnum mt-1 font-display text-xl font-bold text-ink">4 800+ позиций</div>
            <div className="text-xs text-muted">в наличии и под заказ за 1–2 дня</div>
          </div>
        </div>

        <div>
          <p className="eyebrow">О сервисе</p>
          <h2 className="mt-3 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-tight text-ink">
            Мастерская «РемТех» работает с 2009 года
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            За это время мы отремонтировали более 26 000 единиц техники. Мы не навязываем ремонт:
            если починка невыгодна, честно скажем об этом и подскажем, что делать дальше.
          </p>
          <ul className="mt-6 space-y-4">
            {FACTS.map((fact) => {
              const Icon = fact.icon;
              return (
                <li key={fact.title} className="flex gap-4">
                  <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-ink">{fact.title}</div>
                    <div className="text-sm leading-relaxed text-muted">{fact.text}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line lg:col-span-2 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-paper px-6 py-6">
              <div className="tnum font-display text-3xl font-bold text-ink sm:text-[32px]">{stat.value}</div>
              <div className="mt-1 text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
