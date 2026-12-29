import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone, Truck } from "lucide-react";
import { BookingFormWithQuery } from "@/components/BookingForm";
import { PageHero } from "@/components/ui/SectionHeading";
import { COMPANY } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Контакты сервисного центра РемТех: телефон, адрес мастерской в Москве, режим работы и форма заявки на выезд мастера.",
};

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="card flex gap-4 p-5">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">{icon}</span>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{title}</div>
        <div className="mt-1 leading-relaxed text-ink">{children}</div>
      </div>
    </div>
  );
}

export default function ContactsPage() {
  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title="Свяжитесь с нами или оставьте заявку"
        text="Звоните ежедневно с 8:00 до 22:00 или оставьте заявку — диспетчер перезвонит в течение 5 минут и подберёт удобное время визита мастера."
      />

      <div className="container-x py-10 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div className="space-y-4">
            <InfoCard icon={<Phone className="size-5" />} title="Телефон">
              <a
                href={COMPANY.phoneHref}
                className="font-display text-2xl font-bold text-ink transition hover:text-brand-dark"
              >
                {COMPANY.phone}
              </a>
              <div className="mt-1 text-sm text-muted">Звонок по России бесплатный</div>
            </InfoCard>

            <InfoCard icon={<MapPin className="size-5" />} title="Мастерская и приёмная">
              <div className="font-semibold">{COMPANY.address}</div>
              <div className="text-sm text-muted">{COMPANY.metro}</div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Приёмная работает для выдачи техники после стационарного ремонта и приноса небольших
                приборов. Выезд мастера на дом — по всему городу и области.
              </p>
            </InfoCard>

            <InfoCard icon={<Clock className="size-5" />} title="Режим работы">
              <div className="font-semibold">{COMPANY.hours}</div>
              <div className="text-sm text-muted">Заявки на сайте принимаются круглосуточно</div>
            </InfoCard>

            <InfoCard icon={<Mail className="size-5" />} title="Почта">
              <a href={`mailto:${COMPANY.email}`} className="font-semibold text-brand-dark hover:underline">
                {COMPANY.email}
              </a>
              <div className="text-sm text-muted">Для вопросов по рекламациям и гарантии</div>
            </InfoCard>

            <InfoCard icon={<Truck className="size-5" />} title="Выезд мастера">
              <div className="font-semibold">Москва и Московская область</div>
              <div className="text-sm text-muted">
                Среднее время выезда по Москве — 47 минут. Выезд в пределах МКАД бесплатный при ремонте.
              </div>
            </InfoCard>
          </div>

          <div id="booking" className="scroll-mt-24">
            <Suspense
              fallback={<div className="card p-8 text-sm text-muted">Загружаем форму заявки…</div>}
            >
              <BookingFormWithQuery />
            </Suspense>
          </div>
        </div>
      </div>
    </>
  );
}
