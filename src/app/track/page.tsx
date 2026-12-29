import type { Metadata } from "next";
import { Suspense } from "react";
import { TrackForm } from "@/components/TrackForm";
import { PageHero } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Статус заявки",
  description: "Отслеживайте статус заявки на ремонт бытовой техники по номеру заявки или телефону.",
};

export default function TrackPage() {
  return (
    <>
      <PageHero
        eyebrow="Отслеживание"
        title="Статус заявки на ремонт"
        text="Введите номер заявки — покажем этап, историю изменений и запись о визите мастера."
      />
      <div className="container-x py-10 lg:py-14">
        <Suspense
          fallback={<div className="card p-10 text-center text-sm text-muted">Загружаем форму…</div>}
        >
          <TrackForm />
        </Suspense>
      </div>
    </>
  );
}
