import { GOOGLE_REVIEWS_URL, REVIEW_COUNT, REVIEW_RATING } from "@/lib/reviews";
import { GoogleG, Stars } from "./google-bits";

// Compact Google rating pill for the hero. Linked only when a real Google
// reviews / Business Profile URL has been configured.
export function ReviewBadge() {
  const label = `${REVIEW_RATING} on Google · ${REVIEW_COUNT} Reviews`;
  const inner = (
    <>
      <span className="flex size-6 items-center justify-center rounded-full bg-white">
        <GoogleG className="size-4" />
      </span>
      <Stars className="size-3.5" />
      <span className="text-[0.8rem] font-semibold text-white sm:text-sm">{label}</span>
    </>
  );
  const cls =
    "mb-4 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-white/25 bg-primary/55 px-3 py-1.5 backdrop-blur-sm";
  return GOOGLE_REVIEWS_URL ? (
    <a
      href={GOOGLE_REVIEWS_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className={cls + " transition-colors hover:border-accent/70"}
    >
      {inner}
    </a>
  ) : (
    <p className={cls} aria-label={label}>
      {inner}
    </p>
  );
}
