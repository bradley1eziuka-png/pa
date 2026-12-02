import {
  BadgeDollarSign,
  ClipboardList,
  Clock,
  Handshake,
  Paintbrush,
  ShieldCheck,
} from "lucide-react";

import { SectionHeading } from "./section-heading";

const REASONS = [
  {
    icon: Clock,
    title: "Over 10 Years of Experience",
    description:
      "Industry experience and skilled paint application across residential and commercial projects.",
  },
  {
    icon: Paintbrush,
    title: "Quality Workmanship",
    description: "An emphasis on preparation, precision, and attention to detail.",
  },
  {
    icon: Handshake,
    title: "MBE Certified",
    description: "A Minority Business Enterprise serving residential and commercial customers.",
  },
  {
    icon: ShieldCheck,
    title: "Fully Insured",
    description: "Professional painting services backed by business insurance.",
  },
  {
    icon: BadgeDollarSign,
    title: "Fair Pricing",
    description: "Professional craftsmanship without unnecessary costs.",
  },
  {
    icon: ClipboardList,
    title: "Free Estimates",
    description:
      "An opportunity to discuss your project and receive an estimate before moving forward.",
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
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
