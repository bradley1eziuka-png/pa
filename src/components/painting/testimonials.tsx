import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { GOOGLE_REVIEWS_URL, REVIEWS, REVIEW_COUNT, REVIEW_RATING, initials } from "@/lib/reviews";
import { GoogleG, Stars } from "./google-bits";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

const AVATAR_BG = ["bg-primary", "bg-[#8A6118]", "bg-[#1d4f7a]", "bg-[#2f6b4f]", "bg-[#6a3d5e]"];

// Google-style review cards in a dependency-free carousel: three cards per view
// on desktop, one on mobile. Card widths are pure CSS (no layout shift); JS only
// tracks which card is first in view.
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => setPerView(mq.matches ? 3 : 1);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  if (REVIEWS.length === 0) return null;

  const max = Math.max(REVIEWS.length - perView, 0);
  const current = Math.min(index, max);
  const go = (i: number) => setIndex(Math.min(Math.max(i, 0), max));

  return (
    <section id="reviews" className="section-pad scroll-mt-24 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Customer Reviews" title="What Our Customers Say" />
        <p className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-sm font-semibold text-primary">
          <GoogleG className="size-5" />
          <Stars className="size-4" />
          <span>
            {REVIEW_RATING} on Google · {REVIEW_COUNT} Reviews
          </span>
          {GOOGLE_REVIEWS_URL && (
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-text underline underline-offset-4"
            >
              See all on Google
            </a>
          )}
        </p>

        <Reveal
          className="relative mt-12"
          delay={100}
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
        >
          <div
            className="-mx-3 overflow-hidden"
            onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              const start = touchX.current;
              touchX.current = null;
              const end = e.changedTouches[0]?.clientX;
              if (start == null || end == null || Math.abs(end - start) < 40) return;
              go(current + (end < start ? 1 : -1));
            }}
          >
            <ul
              className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${current * (100 / perView)}%)` }}
            >
              {REVIEWS.map((r, i) => {
                const visible = i >= current && i < current + perView;
                return (
                  <li
                    key={r.name}
                    className="flex w-full shrink-0 basis-full px-3 lg:basis-1/3"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${REVIEWS.length}`}
                    aria-hidden={!visible}
                  >
                    <figure className="relative flex w-full flex-col rounded-2xl border border-border bg-white p-6 shadow-[0_2px_20px_-12px_rgba(0,0,0,0.18)]">
                      <GoogleG className="absolute right-5 top-5 size-6" />
                      <div className="flex items-center gap-3 pr-9">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex size-11 shrink-0 items-center justify-center rounded-full font-display text-base font-semibold text-white",
                            AVATAR_BG[i % AVATAR_BG.length],
                          )}
                        >
                          {initials(r.name)}
                        </span>
                        <div>
                          <figcaption className="font-display text-base font-bold text-primary">
                            {r.name}
                          </figcaption>
                          <div className="mt-1 flex items-center">
                            <Stars count={r.rating} className="size-4" />
                            <span className="sr-only">{r.rating} out of 5 stars on Google</span>
                          </div>
                        </div>
                      </div>
                      <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-foreground">
                        “{r.text}”
                      </blockquote>
                      {r.excerpt && (
                        <p className="mt-3 text-xs text-muted-foreground">
                          Excerpt from a Google review
                        </p>
                      )}
                    </figure>
                  </li>
                );
              })}
            </ul>
          </div>

          {max > 0 && (
            <>
              <button
                type="button"
                onClick={() => go(current - 1)}
                disabled={current === 0}
                aria-label="Previous reviews"
                className="absolute -left-1 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-primary shadow-md transition-colors hover:border-accent hover:text-gold-text disabled:pointer-events-none disabled:opacity-40 lg:-left-5 lg:flex"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(current + 1)}
                disabled={current === max}
                aria-label="Next reviews"
                className="absolute -right-1 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-primary shadow-md transition-colors hover:border-accent hover:text-gold-text disabled:pointer-events-none disabled:opacity-40 lg:-right-5 lg:flex"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
        </Reveal>

        {max > 0 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => go(current - 1)}
              disabled={current === 0}
              aria-label="Previous reviews"
              className="mr-2 flex size-10 items-center justify-center rounded-full border border-border bg-white text-primary shadow-sm transition-colors hover:border-accent hover:text-gold-text disabled:pointer-events-none disabled:opacity-40 lg:hidden"
            >
              <ChevronLeft className="size-5" />
            </button>
            {Array.from({ length: max + 1 }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to reviews ${i + 1} of ${max + 1}`}
                aria-current={i === current}
                className="flex size-6 items-center justify-center"
              >
                <span
                  className={cn(
                    "block h-2.5 rounded-full transition-all",
                    i === current ? "w-6 bg-accent" : "w-2.5 bg-primary/25",
                  )}
                />
              </button>
            ))}
            <button
              type="button"
              onClick={() => go(current + 1)}
              disabled={current === max}
              aria-label="Next reviews"
              className="ml-2 flex size-10 items-center justify-center rounded-full border border-border bg-white text-primary shadow-sm transition-colors hover:border-accent hover:text-gold-text disabled:pointer-events-none disabled:opacity-40 lg:hidden"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
