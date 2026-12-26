import { ArrowRight, Check, Phone } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { SERVICES } from "@/lib/services-data";
import { PUBLISHED_AREAS, type AreaConfig } from "@/lib/service-areas";
import { EstimateFormCard } from "./estimate-form";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";
import { Reveal } from "./reveal";

// Service area landing page. Uses the same section patterns as the service
// pages so it reads as part of the same site. The estimate form below posts to
// the shared Formspree endpoint and tags the lead with this page and area.
export function AreaPage({ area }: { area: AreaConfig }) {
  const hero = area.heroPhoto;
  const otherAreas = PUBLISHED_AREAS.filter((a) => a.slug !== area.slug);
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section id="top" className="relative isolate flex min-h-[68vh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={hero.src}
            srcSet={hero.srcSet}
            sizes="100vw"
            width={hero.width}
            height={hero.height}
            alt={hero.alt}
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-linear-to-b from-primary/70 via-primary/55 to-primary/50" />
          <div className="absolute inset-0 bg-linear-to-r from-primary/55 via-primary/30 to-primary/20" />
        </div>
        <div className="mx-auto w-full max-w-4xl px-6 py-32 text-center sm:py-36 lg:py-40">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {area.eyebrow}
          </p>
          <h1 className="font-display text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {area.h1}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {area.intro}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
        </div>
      </section>

      {/* ── Services in this area ────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Painting Services"
            title={`Painting Services in ${area.name}`}
            description="Residential and commercial, interior and exterior, with the preparation each surface needs."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {area.sections.map((s, i) => {
              const service = SERVICES[s.key];
              return (
                <Reveal
                  as="article"
                  key={s.key}
                  delay={i === 0 ? 0 : ((i - 1) % 2) * 100}
                  className={
                    "flex flex-col rounded-2xl border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] " +
                    (i === 0 ? "border-accent/50 md:col-span-2" : "border-border")
                  }
                >
                  <h3 className="font-display text-xl font-semibold tracking-tight text-primary">
                    {s.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                  <a
                    href={service.path}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-text transition-all hover:gap-2.5"
                  >
                    Learn about {service.title.toLowerCase()}
                    <ArrowRight className="size-4" />
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Preparation ──────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading align="left" eyebrow="Our Approach" title={area.prep.title} />
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {area.prep.body}
            </p>
            <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {area.prep.points.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-[0.95rem] text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold-text" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal
            delay={120}
            className="overflow-hidden rounded-3xl border border-border shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]"
          >
            <img
              src={area.gallery[0]!.src}
              srcSet={area.gallery[0]!.srcSet}
              sizes="(min-width: 1024px) 540px, 92vw"
              width={area.gallery[0]!.width}
              height={area.gallery[0]!.height}
              alt={area.gallery[0]!.alt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* ── Why Painting P.A. ────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Why Painting P.A." title={area.why.title} />
          <div
            className={
              "mt-14 grid gap-6 sm:grid-cols-2 " +
              (area.why.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")
            }
          >
            {area.why.items.map((item, i) => (
              <Reveal
                key={item.title}
                delay={(i % 4) * 100}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm">
                  <Check className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Our Work"
            title="Examples of Our Workmanship"
            description="Authentic project photos showing clean lines, smooth finishes, and careful preparation."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {area.gallery.map((item, i) => (
              <Reveal
                as="figure"
                key={item.label}
                delay={(i % 4) * 100}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)]"
              >
                <img
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 92vw"
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-sm font-semibold text-primary">
                  {item.label}
                </figcaption>
              </Reveal>
            ))}
          </div>
          <Reveal
            as="p"
            className="mt-10 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
          >
            Project photos supplied by owner Quinzale Taylor. Some predate the 2022 founding of
            Painting P.A.
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Questions & Answers"
            title={`Painting in ${area.name}: FAQ`}
            description="Straightforward answers to help you feel ready to start your project."
          />
          <Accordion type="single" collapsible className="mt-12 space-y-4">
            {area.faqs.map((faq, i) => (
              <Reveal key={faq.q} delay={(i % 3) * 80}>
                <AccordionItem
                  value={`item-${i}`}
                  className="rounded-xl border border-border bg-card px-6 shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
                >
                  <AccordionTrigger className="py-5 text-left font-display text-base font-semibold tracking-tight text-primary hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              </Reveal>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── Related links ────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <SectionHeading eyebrow="Explore" title="Our Painting Services" />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {Object.values(SERVICES).map((s, i) => (
              <Reveal
                as="a"
                key={s.slug}
                delay={i * 80}
                href={s.path}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-accent/60 hover:text-gold-text"
              >
                {s.title}
                <ArrowRight className="size-4" />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            <a
              href="/service-areas"
              className="font-semibold text-primary underline decoration-accent/60 underline-offset-4 hover:text-gold-text"
            >
              All service areas
            </a>
            {otherAreas.map((a) => (
              <span key={a.slug}>
                {" · "}
                <a
                  href={a.path}
                  className="font-semibold text-primary underline decoration-accent/60 underline-offset-4 hover:text-gold-text"
                >
                  {a.name}
                </a>
              </span>
            ))}
            {" · "}
            <a
              href="/"
              className="font-semibold text-primary underline decoration-accent/60 underline-offset-4 hover:text-gold-text"
            >
              Painting P.A. home
            </a>
          </p>
        </div>
      </section>

      {/* ── Closing CTA with estimate form ───────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-primary">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal className="text-center lg:text-left">
            <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Request a Free Painting Estimate
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">{area.ctaBody}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              After you send your request, Painting P.A. will contact you to talk through your
              project and provide your estimate. There is no cost or obligation.
            </p>
            <a
              href={BUSINESS_PHONE_TEL}
              className={ctaButton({ variant: "outlineLight", size: "lg" }) + " mt-8"}
            >
              <Phone className="size-4" />
              Call {BUSINESS_PHONE}
            </a>
          </Reveal>
          <EstimateFormCard
            id="estimate"
            className="scroll-mt-28"
            source={`Service area page: ${area.name}`}
            serviceArea={`${area.name}, PA`}
          />
        </div>
      </section>
    </>
  );
}
