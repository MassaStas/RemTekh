import Link from "next/link";
import { Phone } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FaqRow } from "@/db/schema";
import { COMPANY } from "@/lib/catalog";

export function FaqSection({ items }: { items: FaqRow[] }) {
  return (
    <section id="faq" className="scroll-mt-24 py-16 lg:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Вопросы и ответы"
            title="Частые вопросы о ремонте"
            text="Коротко о цене, гарантии и сроках. Если не нашли ответ — позвоните, подскажем."
          />
          <div className="mt-8 rounded-card border border-line glass p-6 shadow-card">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Не нашли ответ?</div>
            <div className="mt-2 font-display text-lg font-semibold text-ink">
              Проконсультируем бесплатно
            </div>
            <a
              href={COMPANY.phoneHref}
              className="mt-4 flex items-center gap-2 text-xl font-bold text-ink transition hover:text-brand-dark"
            >
              <Phone className="size-5 text-brand" />
              {COMPANY.phone}
            </a>
            <p className="mt-2 text-sm text-muted">{COMPANY.hours}. Звонок по России бесплатный.</p>
            <Link href="/contacts#booking" className="btn btn-dark btn-sm mt-5">
              Задать вопрос через заявку
            </Link>
          </div>
        </div>
        <div>{items.length > 0 ? <FaqAccordion items={items} /> : <p className="text-muted">Вопросы скоро появятся.</p>}</div>
      </div>
    </section>
  );
}
