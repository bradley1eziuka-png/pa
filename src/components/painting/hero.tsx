import { ArrowRight, Check, Phone } from "lucide-react";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL, COPY } from "@/lib/site-config";
import { PHOTOS } from "@/lib/media";
import { ctaButton } from "./buttons";
import { EstimateFormCard } from "./estimate-form";

const TRUST = ["10+ Years of Experience", "MBE Certified", "Insured", "Free Estimates"];

// Two-column hero: headline + CTAs + trust indicators on the left, compact
// estimate form card on the right. Sized to fit one desktop viewport,
// including the fixed navigation. Stacks on mobile.
export function Hero() {
  const hero = PHOTOS.tealBedroom;
  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh items-center overflow-hidden lg:h-svh lg:min-h-[640px]"
    >
      <div className="absolute inset-0 -z-10">
        {/* Decorative background: phones get a portrait door photo, tablets a portrait crop of the teal wall, desktop the full teal photo. */}
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet="/images/entry-doors-green-detail-744.webp"
            sizes="100vw"
          />
          <source
            media="(max-width: 1023px)"
            srcSet="/images/hero-teal-bedroom-mobile-480.webp 480w, /images/hero-teal-bedroom-mobile-720.webp 720w"
            sizes="100vw"
          />
          <img
            src={hero.src}
            srcSet={hero.srcSet}
            sizes="100vw"
            width={hero.width}
            height={hero.height}
            alt=""
            className="h-full w-full object-cover object-[50%_45%]"
            loading="eager"
            fetchPriority="high"
          />
        </picture>
        <div className="absolute inset-0 bg-linear-to-b from-primary/45 via-primary/10 to-primary/20" />
        <div className="absolute inset-0 bg-linear-to-r from-primary/55 via-primary/20 to-primary/0" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 pb-12 pt-28 lg:pb-8 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div className="max-w-xl">
            <p className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {COPY.hero.eyebrow}
            </p>

            <h1 className="font-display text-balance text-[2.1rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[2.6rem] xl:text-[3rem]">
              {COPY.hero.headline}
            </h1>

            {COPY.hero.tagline && (
              <p className="mt-3 text-balance font-display text-lg font-semibold tracking-tight text-accent sm:text-2xl">
                {COPY.hero.tagline}
              </p>
            )}

            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90 sm:text-[1.05rem]">
              {COPY.hero.subheadline}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#estimate" className={ctaButton({ variant: "gold", size: "lg" })}>
                Get a Free Estimate
                <ArrowRight className="size-4" />
              </a>
              <a
                href={BUSINESS_PHONE_TEL}
                className={ctaButton({ variant: "outlineLight", size: "lg" })}
              >
                <Phone className="size-4" />
                Call {BUSINESS_PHONE}
              </a>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-semibold text-white sm:max-w-md">
              {TRUST.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:pl-4">
            <EstimateFormCard id="estimate" />
          </div>
        </div>
      </div>
    </section>
  );
}
