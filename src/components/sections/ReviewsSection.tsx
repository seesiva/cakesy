import { Star } from "lucide-react";
import { customerReviews } from "@/data/reviews";
import { Section, SectionHeading } from "@/components/ui/section";

export function ReviewsSection() {
  return (
    <Section warm rhythm="tight">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Kind words"
          title="Loved Across Coimbatore"
          intro="A few notes shared by Cakesy customers."
        />
        <div
          className="flex items-center gap-2 text-text"
          aria-label="Customer rating: 4.9 out of 5"
        >
          <span className="font-display text-3xl tabular-nums">4.9</span>
          <div>
            <div className="flex gap-0.5 text-accent" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} className="size-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-text-secondary">Customer rating</p>
          </div>
        </div>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {customerReviews.map((review) => (
          <figure
            key={`${review.name}-${review.date ?? review.quote}`}
            className="flex min-h-44 flex-col justify-between gap-6 rounded-lg border border-border bg-surface p-5 shadow-sm"
          >
            <blockquote className="font-display text-lg italic leading-relaxed text-text">
              “{review.quote}”
            </blockquote>
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <span className="font-semibold text-text">{review.name}</span>
              {review.date && (
                <time dateTime={review.date} className="text-text-muted">
                  {review.dateLabel}
                </time>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
