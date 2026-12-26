import { ArrowRight, Check, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { SERVICE_LIST, type ServiceConfig } from "@/lib/services-data";
import { BeforeAfter } from "./before-after";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";
import { Reveal } from "./reveal";

// Generates a complete service page from a single ServiceConfig so all four
// service pages share one cohesive layout, voice, and visual system.
export function ServicePage({ service }: { service: ServiceConfig }) {
  return (
    <>
      {/* ── Service hero ─────────────────────────────────────────────── */}
      <section id="top" className="relative isolate flex min-h-[68vh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={service.heroImage}
            alt={service.heroAlt}
            width={1323}
            height={992}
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
            {service.eyebrow}
          </p>
          <h1 className="font-display text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {service.h1}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {service.intro}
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
              Call Now
            </a>
          </div>
          <p className="mt-7 flex items-center justify-center gap-2.5 text-sm font-medium text-white/80">
            <Phone className="size-4 text-accent" />
            <span>Or call us at</span>
            <a
              href={BUSINESS_PHONE_TEL}
              className="font-semibold text-white underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              {BUSINESS_PHONE}
            </a>
          </p>
        </div>
      </section>

      {/* ── Explanation ──────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading align="left" eyebrow="The Service" title={service.explanation.title} />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.explanation.body.split("\n\n").map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {service.related.lead}{" "}
              {service.related.links.map((l, i) => (
                <span key={l.href}>
                  {i > 0 && " and "}
                  <a
                    href={l.href}
                    className="font-semibold text-primary underline decoration-accent/60 underline-offset-4 hover:text-gold-text"
                  >
                    {l.label}
                  </a>
                </span>
              ))}
              . We serve Pittsburgh and all of{" "}
              <a
                href="/service-areas/allegheny-county"
                className="font-semibold text-primary underline decoration-accent/60 underline-offset-4 hover:text-gold-text"
              >
                Allegheny County
              </a>
              .
            </p>
            <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {service.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-[0.95rem] text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold-text" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <a href="/#estimate" className={ctaButton({ variant: "solid", size: "md" })}>
                Get a Free Estimate
                <ArrowRight className="size-4" />
              </a>
            </div>
          </Reveal>
          {(() => {
            const feature = service.gallery[1] ?? service.gallery[0];
            return (
              <Reveal
                delay={120}
                className="overflow-hidden rounded-3xl border border-border shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]"
              >
                <img
                  src={feature!.src}
                  srcSet={feature!.srcSet}
                  sizes="(min-width: 1024px) 540px, 92vw"
                  width={feature!.width}
                  height={feature!.height}
                  alt={feature!.alt}
                  loading="lazy"
                  style={{ objectPosition: feature!.position }}
                  className="aspect-[4/3] w-full object-cover"
                />
              </Reveal>
            );
          })()}
        </div>
      </section>

      {/* ── Benefits ─────────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Why It Matters"
            title={`The Benefits of ${service.title}`}
            description="Preparation, precision, and attention to detail on every project."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-3 lg:gap-8">
            {service.benefits.map((benefit, i) => (
              <Reveal
                key={benefit.title}
                delay={i * 100}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_45px_-22px_rgba(0,0,0,0.25)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm">
                  <Check className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="How It Works"
            title="A Simple Path to a Finished Project"
            description="Three straightforward steps from your first call to the final finish."
          />
          <div className="relative mt-16">
            <div
              className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block"
              aria-hidden
            />
            <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
              {service.process.map((step, i) => (
                <Reveal
                  key={step.number}
                  delay={i * 120}
                  className="relative flex flex-col items-center text-center sm:items-start sm:text-left"
                >
                  <span className="flex size-14 items-center justify-center rounded-full border-2 border-accent bg-background font-display text-xl font-semibold text-gold-text shadow-sm">
                    {step.number}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Gallery ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Our Work"
            title="Our Work"
            description="Authentic project photos showing clean lines, smooth finishes, and careful preparation."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
            {service.gallery.map((item, i) => (
              <Reveal
                as="figure"
                key={item.label}
                delay={(i % 2) * 100}
                className="group relative overflow-hidden rounded-2xl border border-border shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)]"
              >
                <img
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes="(min-width: 1024px) 520px, (min-width: 640px) 45vw, 92vw"
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  loading="lazy"
                  style={{ objectPosition: item.position }}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/70 via-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 p-5 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <span className="h-px w-6 bg-accent" />
                  <span className="text-sm font-semibold tracking-wide">{item.label}</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
          {service.showBeforeAfter && <BeforeAfter />}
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
            title={`${service.title} FAQ`}
            description="Straightforward answers to help you feel ready to start your project."
          />
          <Accordion type="single" collapsible className="mt-12 space-y-4">
            {service.faqs.map((faq, i) => (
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

      {/* ── Other services (internal links) ──────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <SectionHeading eyebrow="More Services" title="Explore Our Other Painting Services" />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {SERVICE_LIST.filter((s) => s.slug !== service.slug).map((s, i) => (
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
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section
        id="estimate-cta"
        className="relative isolate scroll-mt-24 overflow-hidden bg-primary"
      >
        <div className="absolute inset-0 -z-10">
          <img
            src={service.heroImage}
            alt=""
            aria-hidden
            loading="lazy"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/90 to-primary/75" />
        </div>
        <Reveal className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24 lg:py-28">
          <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Start Your Painting Project?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            {service.ctaBody}
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/60">
            After you request an estimate, Painting P.A. will contact you to talk through your
            project and provide your estimate. There is no cost or obligation.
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
              Call Now
            </a>
          </div>
          <p className="mt-8 text-sm font-medium text-white/60">
            Or call us directly at{" "}
            <a
              href={BUSINESS_PHONE_TEL}
              className="font-semibold text-white underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              {BUSINESS_PHONE}
            </a>
          </p>
        </Reveal>
      </section>
    </>
  );
}
