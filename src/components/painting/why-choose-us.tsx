import {
  BadgeDollarSign,
  ClipboardList,
  Clock,
  Handshake,
  Paintbrush,
  ShieldCheck,
} from "lucide-react";

import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

const REASONS = [
  {
    icon: Clock,
    title: "Over 10 Years of Experience",
    description:
      "Owner Quinzale Taylor has more than 10 years of industry experience in residential and commercial painting. Painting P.A. was founded in 2022.",
  },
  {
    icon: Paintbrush,
    title: "Quality Workmanship",
    description:
      "Owner Quinzale Taylor has experience correcting workmanship problems on new construction projects, which is why preparation comes first: scraping, patching, sanding, and priming before paint goes on.",
  },
  {
    icon: Handshake,
    title: "MBE Certified",
    description:
      "Painting P.A. is a Minority Business Enterprise (MBE) certified company, relevant to commercial property owners and organizations that want to work with minority-owned businesses.",
  },
  {
    icon: ShieldCheck,
    title: "Insured",
    description:
      "Painting P.A. is an insured business, serving both homeowners and commercial property owners.",
  },
  {
    icon: BadgeDollarSign,
    title: "Fair Pricing",
    description:
      "Skilled craftsmanship and attention to detail at a fair price, without unnecessary costs.",
  },
  {
    icon: ClipboardList,
    title: "Free Estimates",
    description:
      "Tell us about your project by phone or online. We discuss the details, then provide a free estimate before any work moves forward.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad scroll-mt-24 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Choose Painting P.A."
          description="Experience, careful preparation, and fair pricing behind every project."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <Reveal
                key={reason.title}
                delay={(i % 3) * 100}
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_45px_-22px_rgba(0,0,0,0.25)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm transition-colors group-hover:bg-accent group-hover:text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
