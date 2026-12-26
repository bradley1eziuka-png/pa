import { ArrowRight, MapPin, Phone } from "lucide-react";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { SERVICE_LIST } from "@/lib/services-data";
import { PUBLISHED_AREAS } from "@/lib/service-areas";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";
import { Reveal } from "./reveal";

// /service-areas directory. Lists only published (owner-confirmed) areas.
export function AreasDirectory() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary">
        <div className="mx-auto max-w-4xl px-6 pb-20 pt-36 text-center sm:pb-24 sm:pt-40">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Service Areas
          </p>
          <h1 className="font-display text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Painting Services Across Pittsburgh &amp; Allegheny County, PA
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
            Painting P.A. is based in Pittsburgh and provides residential and commercial painting
            throughout Allegheny County. Choose your area to see how we can help.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/#estimate" className={ctaButton({ variant: "gold", size: "lg" })}>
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
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="mx-auto max-w-5xl px-6">
          <SectionHeading eyebrow="Where We Work" title="Where Painting P.A. Serves" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal
              as="a"
              href="/"
              className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all hover:-translate-y-1 hover:border-accent/50"
            >
              <MapPin className="size-6 text-gold-text" />
              <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-primary">
                Pittsburgh, PA
              </h2>
              <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                Our home base. Residential and commercial painting for Pittsburgh homeowners and
                businesses, starting from our home page.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-text">
                Painting in Pittsburgh
                <ArrowRight className="size-4" />
              </span>
            </Reveal>
            {PUBLISHED_AREAS.map((area, i) => (
              <Reveal
                as="a"
                key={area.slug}
                delay={((i + 1) % 2) * 100}
                href={area.path}
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all hover:-translate-y-1 hover:border-accent/50"
              >
                <MapPin className="size-6 text-gold-text" />
                <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-primary">
                  {area.name}, PA
                </h2>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {area.type === "county"
                    ? "Commercial, residential, interior, and exterior painting for properties throughout Allegheny County."
                    : area.metaDescription}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-text">
                  Painting in {area.name}
                  <ArrowRight className="size-4" />
                </span>
              </Reveal>
            ))}
          </div>
          <Reveal
            as="p"
            className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground"
          >
            Not sure whether your property is in our service area? Call{" "}
            <a href={BUSINESS_PHONE_TEL} className="font-semibold text-primary underline">
              {BUSINESS_PHONE}
            </a>{" "}
            or send an estimate request and we&apos;ll let you know.
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <SectionHeading eyebrow="Services" title="Painting Services We Offer" />
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {SERVICE_LIST.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 80}>
                <a
                  href={s.path}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-accent/60 hover:text-gold-text"
                >
                  {s.title}
                  <ArrowRight className="size-4" />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
