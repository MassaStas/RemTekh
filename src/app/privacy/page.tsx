import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/SectionHeading";
import { COMPANY } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Политика обработки персональных данных сервисного центра РемТех.",
};

const SECTIONS: { title: string; paragraphs: string[] }[] = [
  {
    title: "1. Общие положения",
    paragraphs: [
      `Настоящая политика обработки персональных данных составлена в соответствии с требованиями Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных» и определяет порядок обработки персональных данных и меры по обеспечению их безопасности, предпринимаемые Смирновым А. В. (далее — Оператор).`,
      "Обработка персональных данных осуществляется на законной и справедливой основе, в целях обеспечения выполнения обязательств Оператора перед клиентами по договору на оказание услуг по ремонту бытовой техники.",
    ],
  },
  {
    title: "2. Какие данные мы обрабатываем",
    paragraphs: [
      "Имя, номер телефона, адрес выезда, описание поломки, удобное время визита, а также технические данные: IP-адрес, файлы cookie и сведения о браузере, автоматически передаваемые при посещении сайта.",
      "Данные используются исключительно для связи с вами по заявке, выполнения ремонта и информирования о статусе заявки. Мы не передаём данные третьим лицам, за исключением случаев, предусмотренных законодательством.",
    ],
  },
  {
    title: "3. Цели обработки",
    paragraphs: [
      "Приём и обработка заявок на ремонт, связь с клиентом, выезд мастера, оформление гарантийных обязательств, ответы на обращения и улучшение работы сайта.",
    ],
  },
  {
    title: "4. Хранение и защита",
    paragraphs: [
      "Персональные данные хранятся в защищённой базе данных на серверах в Российской Федерации. Доступ к ним имеют только уполномоченные сотрудники Оператора. Срок хранения — до отзыва согласия клиентом либо до истечения срока давности по гарантийным обязательствам.",
    ],
  },
  {
    title: "5. Ваши права",
    paragraphs: [
      "Вы вправе запросить сведения об обработке ваших данных, потребовать их уточнения или удаления, а также отозвать согласие на обработку, направив запрос на электронную почту Оператора. Запрос рассматривается в течение 10 рабочих дней.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Документы" title="Политика конфиденциальности" text="Коротко о том, какие данные мы собираем, зачем и как их защищаем." />
      <div className="container-x py-10 lg:py-14">
        <div className="max-w-3xl space-y-8">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-lg font-bold text-ink">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-ink-2">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <div className="card p-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Оператор</div>
            <div className="mt-2 font-semibold text-ink">ИП Смирнов А. В. · {COMPANY.address}</div>
            <div className="mt-1 text-sm text-muted">
              Электронная почта: <a href={`mailto:${COMPANY.email}`} className="text-brand-dark hover:underline">{COMPANY.email}</a>
            </div>
            <Link href="/contacts" className="btn btn-secondary btn-sm mt-4">
              Вернуться к контактам
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
