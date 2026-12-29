import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Stars } from "@/components/ui/Stars";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ReviewWithService } from "@/lib/data";
import { formatDate, initials } from "@/lib/format";

export function ReviewCard({ review }: { review: ReviewWithService }) {
  return (
    <article className="glass flex h-full flex-col rounded-card p-6">
      <div className="flex items-center justify-between gap-3">
        <Stars value={review.rating} />
        <span className="text-xs text-muted">{formatDate(review.createdAt)}</span>
      </div>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">«{review.text}»</p>
      <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft font-display text-sm font-bold text-brand-dark">
          {initials(review.name)}
        </span>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-ink">{review.name}</div>
          <div className="truncate text-xs text-muted">
            {review.city}
            {review.serviceName ? ` · ремонт: ${review.serviceName.toLowerCase()}` : ""}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ReviewsSection({ reviews, total = 1840, average = 4.9 }: { reviews: ReviewWithService[]; total?: number; average?: number }) {
  return (
    <section className="glass py-16 lg:py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Отзывы"
            title="Что говорят клиенты"
            text="Каждый отзыв проходит модерацию — публикуем и хорошие, и не очень."
          />
          <div className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-5 py-3">
            <span className="tnum font-display text-3xl font-bold text-ink">{average.toLocaleString("ru-RU")}</span>
            <div>
              <Stars value={average} />
              <div className="mt-0.5 text-xs text-muted">{total.toLocaleString("ru-RU")} отзывов</div>
            </div>
          </div>
        </div>

        {reviews.length > 0 ? (
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-muted">Отзывов пока нет — будьте первым, кто поделится мнением.</p>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/reviews" className="btn btn-secondary">
            Все отзывы
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/reviews#new-review" className="btn btn-ghost">
            Оставить отзыв
          </Link>
        </div>
      </div>
    </section>
  );
}
