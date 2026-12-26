import { ArrowRight } from "lucide-react";

import { SERVICE_LIST } from "@/lib/services-data";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";
import { Reveal } from "./reveal";

// Concise service-area section. Names only the confirmed area (Pittsburgh and
// Allegheny County); individual municipalities are not listed until the owner
// confirms them.
export function ServiceArea() {
  return (
    <section id="service-area" className="section-pad scroll-mt-24 bg-secondary/40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHeading
          eyebrow="Service Area"
          title="Professional Painting Services Across Pittsburgh & Allegheny County"
        />
        <Reveal
          as="p"
          delay={100}
          className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Painting P.A. paints homes and commercial properties throughout Pittsburgh and Allegheny
          County, Pennsylvania. Homeowners can request interior or exterior painting for the rooms
          and surfaces that need attention. Business owners, property managers, and general
          contractors can request commercial painting for offices, commercial properties, and new
          construction. Not sure whether your project is in our area? Call or send a request and
          we&apos;ll let you know.
        </Reveal>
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
        <Reveal as="p" className="mt-6 text-base text-muted-foreground">
          Learn more about{" "}
          <a
            href="/service-areas/allegheny-county"
            className="font-semibold text-primary underline decoration-accent/60 underline-offset-4 hover:text-gold-text"
          >
            painting in Allegheny County
          </a>{" "}
          or browse all{" "}
          <a
            href="/service-areas"
            className="font-semibold text-primary underline decoration-accent/60 underline-offset-4 hover:text-gold-text"
          >
            service areas
          </a>
          .
        </Reveal>
        <Reveal className="mt-8">
          <a href="/#estimate" className={ctaButton({ variant: "solid", size: "md" })}>
            Get a Free Estimate
            <ArrowRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
