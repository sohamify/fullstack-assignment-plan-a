import { Icons } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";
import { reviews } from "@/data/reviews";

/**
 * Reviews: a swipeable, scroll-snapping carousel on mobile and a grid on
 * desktop. Pure CSS, so it ships no JavaScript and works with keyboard and
 * touch out of the box.
 */
export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="bg-sand/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="reviews-heading"
          eyebrow="Patient reviews"
          title="Kind words from our patients"
          intro="Real experiences from families across Kothrud, Karve Nagar and Warje."
        />
      </div>

      <ul
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 sm:scroll-px-6 sm:px-6 lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-4 lg:overflow-visible"
        aria-label="Patient reviews (swipe to see more)"
        tabIndex={0}
      >
        {reviews.map((review) => (
          <li
            key={review.id}
            className="flex w-[85%] shrink-0 snap-start flex-col rounded-3xl bg-white p-6 shadow-sm sm:w-[45%] lg:w-auto"
          >
            <figure className="flex h-full flex-col">
              <div className="flex text-amber-500" role="img" aria-label={`Rated ${review.rating} out of 5`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Icons.Star key={i} className={`size-4 ${i < review.rating ? "" : "text-line"}`} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-ink/85">
                <p>“{review.text}”</p>
              </blockquote>
              <figcaption className="mt-5 border-t border-line pt-4">
                <p className="font-semibold text-ink">{review.name}</p>
                <p className="text-sm text-muted">
                  {review.area} · {review.treatment}
                </p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
