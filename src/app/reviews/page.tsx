import type { Metadata } from "next";
import { Link } from "lucide-react";
import { ReviewCard } from "@/components/home/ReviewsSection";
import { ReviewForm } from "@/components/ReviewForm";
import { Stars } from "@/components/ui/Stars";
import { PageHero } from "@/components/ui/SectionHeading";
import { getApprovedReviews, getServices } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Отзывы",
  description: "Отзывы клиентов о ремонте бытовой техники в сервисном центре РемТех.",
};

export default async function ReviewsPage() {
  const [reviews, services] = await Promise.all([getApprovedReviews(), getServices()]);
  const average = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;
  const distribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((review) => review.rating === rating).length,
  }));

  return (
    <>
      <PageHero
        eyebrow="Отзывы"
        title="Отзывы клиентов о ремонте"
        text="Публикуем отзывы после модерации — с оценкой, городом и видом техники. Свои отзывы клиенты оставляют здесь же."
      />

      <div className="container-x py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div id="new-review" className="scroll-mt-24 self-start lg:sticky lg:top-28">
            <ReviewForm />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-6 rounded-card border border-line glass p-5 shadow-card">
              <div>
                <div className="tnum font-display text-4xl font-bold text-ink">
                  {average.toLocaleString("ru-RU", { maximumFractionDigits: 1 })}
                </div>
                <Stars value={average} className="mt-1" />
              </div>
              <div className="min-w-[220px] flex-1">
                {distribution.map((row) => (
                  <div key={row.rating} className="flex items-center gap-2 text-xs text-muted">
                    <span className="tnum w-6 shrink-0">{row.rating}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-2">
                      <div
                        className="h-full rounded-full bg-[#f5a623] transition-all duration-500"
                        style={{ width: `${reviews.length ? (row.count / reviews.length) * 100 : 0}%` }}
                      />
                    </div>
                    <span className="tnum w-6 shrink-0 text-right">{row.count}</span>
                  </div>
                ))}
              </div>
              <div className="text-sm text-muted">
                Всего <span className="tnum font-semibold text-ink">{reviews.length}</span> отзывов
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {reviews.length > 0 ? (
                reviews.map((review) => <ReviewCard key={review.id} review={review} />)
              ) : (
                <p className="text-muted">Отзывов пока нет — будьте первым.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
