import type { Metadata } from "next";
import { CircleCheck, ShieldCheck, Wallet } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PriceExplorer } from "@/components/PriceExplorer";
import { PageHero } from "@/components/ui/SectionHeading";
import { getPriceList } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Цены на ремонт",
  description:
    "Прайс-лист на ремонт холодильников, стиральных машин, плит, кондиционеров и другой техники: честные диапазоны цен с работой мастера и запчастями.",
};

const NOTES = [
  {
    icon: CircleCheck,
    title: "Диагностика — 0 ₽",
    text: "Бесплатно при ремонте. Если отказываетесь — выезд и диагностика стоят 500 ₽.",
  },
  {
    icon: ShieldCheck,
    title: "Гарантия до 12 месяцев",
    text: "На работы и запчасти. Срок прописываем в квитанции и соблюдаем его.",
  },
  {
    icon: Wallet,
    title: "Оплата после ремонта",
    text: "Наличными или картой после проверки техники. Предоплата не нужна.",
  },
];

export default async function PricesPage() {
  const priceList = await getPriceList();

  return (
    <>
      <PageHero
        eyebrow="Прайс-лист"
        title="Цены на ремонт бытовой техники"
        text="Указываем диапазон «под ключ»: работа мастера и стандартная запчасть. Итоговую сумму называем после диагностики и согласуем до начала работ."
      />
      <div className="container-x py-10 lg:py-14">
        <PriceExplorer data={priceList} />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {NOTES.map((note) => {
            const Icon = note.icon;
            return (
              <div key={note.title} className="card p-5">
                <span className="grid size-10 place-items-center rounded-xl bg-success-soft text-success">
                  <Icon className="size-5" />
                </span>
                <div className="mt-3 font-semibold text-ink">{note.title}</div>
                <p className="mt-1 text-sm leading-relaxed text-muted">{note.text}</p>
              </div>
            );
          })}
        </div>
      </div>
      <CtaBand />
    </>
  );
}
