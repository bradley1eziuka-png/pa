import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/config";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  LOCATION_LABEL,
} from "@/lib/site-config";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";
import { Reveal } from "./reveal";

// The homepage "Contact" section — a confident call-to-call block that points
// to the estimate form in the hero. The form itself lives in the hero so the
// page never shows two identical forms.
export function ContactSection() {
  return (
    <section id="contact" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Talk About Your Project"
          description="Request a free estimate or reach us directly. We serve Pittsburgh and Allegheny County, PA."
        />

        <Reveal
          delay={100}
          className="mx-auto mt-10 max-w-lg rounded-2xl border border-border bg-secondary/50 p-8 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
        >
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Call Now
          </p>
          <a
            href={BUSINESS_PHONE_TEL}
            className="mt-3 flex items-center justify-center gap-3 font-display text-3xl font-semibold tracking-tight text-primary transition-colors hover:text-gold-text"
          >
            <Phone className="size-7 text-gold-text" />
            {BUSINESS_PHONE}
          </a>
          <ul className="mt-6 space-y-2.5 border-t border-border pt-6 text-left text-sm text-muted-foreground">
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-gold-text" />
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="font-medium text-primary hover:text-gold-text"
              >
                {BUSINESS_EMAIL}
              </a>
            </li>
            {siteConfig.business.hours.map((row) => (
              <li key={row.days} className="flex items-center gap-2.5">
                <Clock className="size-4 shrink-0 text-gold-text" />
                {row.days}, {row.hours}
              </li>
            ))}
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 shrink-0 text-gold-text" />
              {LOCATION_LABEL} · Serving Allegheny County
            </li>
          </ul>
        </Reveal>

        <Reveal
          delay={200}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a href="/#estimate" className={ctaButton({ variant: "gold", size: "lg" })}>
            Get a Free Estimate
            <ArrowRight className="size-4" />
          </a>
          <a href={BUSINESS_PHONE_TEL} className={ctaButton({ variant: "solid", size: "lg" })}>
            <Phone className="size-4" />
            Call Now
          </a>
        </Reveal>
      </div>
    </section>
  );
}
