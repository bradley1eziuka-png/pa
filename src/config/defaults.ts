// ───────────────────────────────────────────────────────────────────────────
// Site copy for Painting P.A. Any field can be overridden in
// site.config.json → content. Keep every statement here verifiable: no
// licenses, bonding, awards, warranties, ratings, review counts, or project
// counts unless the owner has explicitly confirmed them.
// ───────────────────────────────────────────────────────────────────────────

export const DEFAULT_CONTENT = {
  hero: {
    eyebrow: "Professional Painting • Pittsburgh, PA",
    tagline: "",
    subheadline:
      "Professional residential and commercial painting throughout Pittsburgh and Allegheny County. Exceptional craftsmanship, meticulous preparation, and lasting results at a fair price.",
  },
  about: {
    eyebrow: "About Painting P.A.",
    title: "Built on Craftsmanship. Driven by Quality.",
    // Paragraphs are separated by a blank line.
    body: [
      "Founded in 2022 by Quinzale Taylor, Painting P.A. was established to bring a higher standard of craftsmanship to residential and commercial painting throughout Pittsburgh and Allegheny County.",
      "With over 10 years of industry experience, Quinzale recognized a need for highly skilled painters who take pride in the details. His experience improving and correcting workmanship on new construction projects helped shape his commitment to proper preparation, precision, and professional results.",
      "Painting P.A. was built on the belief that customers should not have to choose between fair pricing and quality workmanship. Whether transforming a home or improving a commercial property, the company approaches each project with attention to detail and a commitment to doing the job right.",
      "As an insured, MBE-certified painting company, Painting P.A. is committed to providing professional service and quality craftsmanship.",
    ].join("\n\n"),
    badgeTitle: "Since 2022",
    badgeText: "10+ years of industry experience",
  },
  faqs: [
    {
      q: "What areas does Painting P.A. serve?",
      a: "Painting P.A. serves Pittsburgh and Allegheny County, Pennsylvania, for both homeowners and commercial properties.",
    },
    {
      q: "Do you offer free estimates?",
      a: "Yes. Estimates are free. Request one using the form on this page or call (412) 758-5021, and tell us about your project so we can discuss your needs and provide an estimate.",
    },
    {
      q: "Do you paint both homes and commercial properties?",
      a: "Yes. Painting P.A. provides residential and commercial painting, including interior and exterior projects.",
    },
    {
      q: "How do you prepare surfaces before painting?",
      a: "Preparation depends on the surface. It can include scraping, patching, drywall repair, sanding, and priming, and power washing as part of exterior preparation. Good preparation is the foundation of a smooth, lasting finish.",
    },
    {
      q: "Is Painting P.A. insured?",
      a: "Yes. Painting P.A. is an insured business, and it is a Minority Business Enterprise (MBE) certified company.",
    },
    {
      q: "What are your business hours?",
      a: "Monday through Friday, 8:00 AM to 5:00 PM. You can also send a request through the estimate form at any time.",
    },
  ],
  footerBlurb:
    "Professional residential and commercial painting in Pittsburgh and Allegheny County, PA. Insured, MBE certified, and committed to quality craftsmanship.",
  finalCta: {
    title: "Ready to Start Your Painting Project?",
    body: "Request a free estimate and tell us about your Pittsburgh-area home or commercial property.",
  },
  seo: {
    description:
      "Painting P.A. provides professional residential and commercial painting in Pittsburgh and Allegheny County. Insured, MBE certified, and offering free estimates.",
  },
} as const;

// Hero and service-card photos (paths resolve under /public/images). The
// full photo catalog, with alt text, lives in src/lib/media.ts.
export const DEFAULT_IMAGES = {
  hero: "/images/porch-green-floor-railings-1323.webp",
  residential: "/images/residential-living-room-blue-walls-1323.webp",
  interior: "/images/teal-bedroom-accent-walls-1764.webp",
  exterior: "/images/exterior-green-siding-trim-1323.webp",
  commercial: "/images/commercial-office-walls-trim-1323.webp",
  trust: "/images/entry-doors-green-detail-744.webp",
} as const;
