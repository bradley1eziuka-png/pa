// ───────────────────────────────────────────────────────────────────────────
// Service content for Painting P.A. Every service page is generated from this
// single source so all four share one voice, layout, and visual system.
//
// Only the four confirmed services appear here. Capabilities such as power
// washing, scraping, patching, and spray application are described as part of
// the relevant service, never advertised as standalone services. Do not add
// licensing, warranty, capacity, turnaround, or industry claims without
// owner confirmation.
//
// To hide a service, remove its key from site.config.json → services.enabled.
// ───────────────────────────────────────────────────────────────────────────

import { siteConfig, type ServiceKey } from "@/config";
import { IMAGES } from "./site-images";
import { PHOTOS, type Photo } from "./media";

export type ServiceStep = { number: string; title: string; description: string };
export type ServiceBenefit = { title: string; description: string };
export type ServiceFaq = { q: string; a: string };

export interface ServiceConfig {
  slug: string;
  path: string;
  title: string;
  // <title> tag for the page and the visible H1.
  metaTitle: string;
  h1: string;
  eyebrow: string;
  shortDescription: string;
  // Hero paragraph and homepage-card summary.
  intro: string;
  cardDescription: string;
  // Service-specific closing CTA copy.
  ctaBody: string;
  // Contextual internal links shown beneath the explanation.
  related: { lead: string; links: { label: string; href: string }[] };
  // Unique <meta name="description"> for the service page.
  metaDescription: string;
  explanation: { title: string; body: string };
  // Confirmed capabilities shown as a checklist beside the explanation.
  capabilities: string[];
  benefits: ServiceBenefit[];
  process: ServiceStep[];
  gallery: Photo[];
  faqs: ServiceFaq[];
  heroImage: string;
  heroAlt: string;
  // Show the before-and-after repair comparison on this service page.
  showBeforeAfter?: boolean;
}

// The same simple path applies to every service.
export const SHARED_PROCESS: ServiceStep[] = [
  {
    number: "01",
    title: "Request a Free Estimate",
    description: "Tell us about your project by phone or with the estimate form.",
  },
  {
    number: "02",
    title: "Discuss the Details",
    description:
      "We go over the space, the preparation it needs, and the result you want, then provide your estimate.",
  },
  {
    number: "03",
    title: "Done Right",
    description:
      "Careful preparation and professional application, with attention to detail through the final finish.",
  },
];

const BASE_SERVICES = {
  commercial: {
    slug: "commercial-painting",
    path: "/services/commercial-painting",
    title: "Commercial Painting",
    metaTitle: "Commercial Painters Pittsburgh, PA | Painting P.A.",
    h1: "Commercial Painting Contractors in Pittsburgh, PA",
    eyebrow: "Commercial Painting Services",
    shortDescription:
      "Professional commercial painting for offices, commercial properties, and new construction projects in Pittsburgh and Allegheny County.",
    intro:
      "Painting P.A. provides professional commercial painting throughout Pittsburgh and Allegheny County. With over 10 years of industry experience, our work emphasizes proper surface preparation, precise application, and professional finishes for commercial properties and new construction projects.",
    cardDescription:
      "For business owners, property managers, and general contractors: interior and exterior painting with thorough preparation and an MBE-certified, insured company.",
    metaDescription:
      "Professional commercial painting in Pittsburgh, PA. Skilled preparation, interior and exterior painting, and MBE-certified service. Request a free estimate.",
    explanation: {
      title: "Commercial Painting Built on Preparation and Precision",
      body: "Business owners, property managers, and general contractors need painting that looks professional and is finished right the first time. Painting P.A. paints commercial interiors and exteriors, from offices and common areas to new construction, with careful surface preparation before any paint goes on.\n\nOwner Quinzale Taylor's more than ten years in the trade include identifying and correcting workmanship issues on new construction projects. That first-hand experience shapes how we prepare walls, ceilings, doors, and trim, and it is why we can also address painting and preparation problems left by a previous job.\n\nPainting P.A. is insured and MBE certified, which matters to organizations that want to work with a minority-owned business. Estimates are free.",
    },
    capabilities: [
      "Commercial interior painting",
      "Commercial exterior painting",
      "Office painting and repainting",
      "Walls, ceilings, doors, and trim",
      "Scraping, patching, sanding, and priming",
      "Brush, roller, and cordless spray application",
      "New construction painting",
      "Correction of previous workmanship issues",
    ],
    related: {
      lead: "Commercial projects often combine more than one service:",
      links: [
        {
          label: "interior painting for walls, ceilings, and trim",
          href: "/services/interior-painting",
        },
        { label: "exterior painting for building exteriors", href: "/services/exterior-painting" },
      ],
    },
    benefits: [
      {
        title: "New Construction Experience",
        description:
          "Hands-on experience identifying and correcting workmanship issues on new construction projects.",
      },
      {
        title: "Thorough Preparation",
        description:
          "Careful surface preparation helps the finish look consistent from wall to wall.",
      },
      {
        title: "MBE Certified and Insured",
        description:
          "A Minority Business Enterprise with business insurance, serving commercial property owners and organizations.",
      },
    ],
    process: SHARED_PROCESS,
    gallery: [
      PHOTOS.commercialBlueAccent,
      PHOTOS.commercialBlueDoorway,
      PHOTOS.commercialWindowFrame,
      PHOTOS.commercialBlackDoor,
    ],
    ctaBody:
      "Tell us about your commercial property and what needs painting. We'll discuss the scope and provide a free estimate.",
    faqs: [
      {
        q: "What types of commercial painting projects do you handle?",
        a: "Painting P.A. paints commercial properties, offices, and new construction projects in Pittsburgh and Allegheny County. Call or request a free estimate to talk through your property and what needs to be painted.",
      },
      {
        q: "Do you provide commercial interior and exterior painting?",
        a: "Yes. Painting P.A. paints both the interior and exterior of commercial properties, including walls, ceilings, doors, and trim.",
      },
      {
        q: "Can you correct painting and preparation issues from previous contractors?",
        a: "Correcting workmanship issues is part of owner Quinzale Taylor's background, including on new construction projects. Describe what you're seeing when you request an estimate and we'll discuss what repair and preparation it needs.",
      },
      {
        q: "Is Painting P.A. MBE certified?",
        a: "Yes. Painting P.A. is a Minority Business Enterprise (MBE) certified company.",
      },
      {
        q: "Are you insured for commercial painting projects?",
        a: "Yes. Painting P.A. is an insured business. If your property or organization has specific insurance requirements, mention them when you request an estimate.",
      },
      {
        q: "What information is needed for a commercial painting estimate?",
        a: "The type of property, the areas to be painted (interior, exterior, or both), the surfaces involved, any known repair or preparation issues, and your preferred timing. Photos are helpful but not required. Estimates are free.",
      },
    ],
    heroImage: IMAGES.commercial,
    heroAlt: PHOTOS.commercialOffice.alt,
  },

  residential: {
    slug: "residential-painting",
    path: "/services/residential-painting",
    title: "Residential Painting",
    metaTitle: "House Painters in Pittsburgh, PA | Painting P.A.",
    h1: "Professional House Painters in Pittsburgh, PA",
    eyebrow: "Residential Painting Services",
    shortDescription:
      "Professional residential painting for homes in Pittsburgh and Allegheny County, with careful preparation and fair pricing.",
    intro:
      "Painting P.A. helps Pittsburgh-area homeowners improve both the appearance and the condition of their homes. Every project starts with careful surface preparation and is carried out with attention to detail, quality workmanship, and fair pricing.",
    cardDescription:
      "For homeowners with outdated colors or worn paint: interior and exterior painting with careful preparation, clean finishes, and fair pricing.",
    metaDescription:
      "Professional residential painting in Pittsburgh and Allegheny County. Careful preparation, quality finishes, and fair pricing. Get a free estimate.",
    explanation: {
      title: "Painting That Respects Your Home",
      body: "Faded colors, scuffed walls, peeling paint, and worn trim all make a home feel older than it is. Painting P.A. paints the rooms and surfaces homeowners notice every day, including walls, ceilings, doors, and trim, as well as home exteriors.\n\nThe finished look and how long it holds up depend heavily on preparation. Surfaces are scraped, patched, sanded, and primed first, so the paint goes on a sound, smooth base instead of over damage.\n\nYour home is treated with care from the first brush stroke to the final detail, and you get professional craftsmanship at a fair price. Estimates are free.",
    },
    capabilities: [
      "Interior rooms, ceilings, doors, and trim",
      "Exterior painting for homes",
      "Surface scraping, patching, sanding, and priming",
      "Repair of damaged walls before painting",
      "Brush, roller, and spray application",
      "Free estimates",
    ],
    related: {
      lead: "Whether you are refreshing a few rooms or the whole house, see our",
      links: [
        { label: "interior painting", href: "/services/interior-painting" },
        { label: "exterior painting", href: "/services/exterior-painting" },
      ],
    },
    benefits: [
      {
        title: "Careful Preparation",
        description:
          "Proper preparation is the foundation of a smooth finish that looks right and lasts.",
      },
      {
        title: "Respect for Your Property",
        description:
          "Your home is treated with care, from protecting your furnishings to paying attention to the details.",
      },
      {
        title: "Fair Pricing",
        description: "Professional craftsmanship without unnecessary costs.",
      },
    ],
    process: SHARED_PROCESS,
    gallery: [PHOTOS.stairwell, PHOTOS.entryDoorsDetail, PHOTOS.bedroomBlue, PHOTOS.stairwellGlass],
    ctaBody:
      "Tell us what you'd like painted in your Pittsburgh-area home. We'll discuss your project and provide a free estimate.",
    faqs: [
      {
        q: "What residential painting services do you offer?",
        a: "Painting P.A. paints the interior and exterior of homes, including walls, ceilings, doors, and trim, with scraping, patching, sanding, and priming as part of the preparation.",
      },
      {
        q: "What affects the cost of painting a home?",
        a: "The size of the area, the condition of the surfaces, how much repair and preparation is needed, and whether the work is interior, exterior, or both. We don't quote prices without seeing the project, so request a free estimate.",
      },
      {
        q: "Can you repair damaged walls before painting?",
        a: "Yes. Scraping, patching, and drywall repair are part of our preparation so damaged walls and ceilings are smooth before paint is applied.",
      },
      {
        q: "Do you paint both the interior and exterior of homes?",
        a: "Yes. Painting P.A. paints home interiors and exteriors, whether you need one room refreshed or both the inside and outside of your home painted.",
      },
      {
        q: "What information should I provide when requesting an estimate?",
        a: "Tell us what you'd like painted, whether it's interior, exterior, or both, anything you've noticed such as peeling paint or damaged walls, and how to reach you. Photos are helpful but not required.",
      },
      {
        q: "What areas do you serve?",
        a: "Painting P.A. serves homeowners in Pittsburgh and throughout Allegheny County, PA.",
      },
    ],
    heroImage: IMAGES.residential,
    heroAlt: PHOTOS.livingRoomBlue.alt,
  },

  interior: {
    slug: "interior-painting",
    path: "/services/interior-painting",
    title: "Interior Painting",
    metaTitle: "Interior Painters in Pittsburgh, PA | Painting P.A.",
    h1: "Professional Interior Painters in Pittsburgh, PA",
    eyebrow: "Interior Painting Services",
    shortDescription:
      "Professional interior painting for homes and commercial spaces in Pittsburgh, with smooth finishes and proper surface preparation.",
    intro:
      "A smooth interior finish is decided before the paint goes on. Painting P.A. repairs, patches, sands, and primes interior surfaces so walls, ceilings, doors, and trim are ready for a clean, consistent finish, in homes and commercial spaces across Pittsburgh and Allegheny County.",
    cardDescription:
      "Walls, ceilings, doors, and trim for homes and commercial spaces, with drywall repair, patching, sanding, and priming done before paint.",
    metaDescription:
      "Refresh your space with professional interior painting in Pittsburgh, PA. Walls, ceilings, doors, trim, and drywall preparation. Free estimates.",
    explanation: {
      title: "Smooth Finishes Start With Preparation",
      body: "Applying paint over a surface is not the same as preparing it. Roller marks, patches that show through, and cracks that return usually trace back to skipped preparation. Painting P.A. scrapes and patches imperfections, repairs drywall, sands, and primes, so each wall and ceiling is smooth and sealed before the first coat.\n\nPaint is then applied by brush and roller, with cordless spray where it suits the job, for even coverage on walls, ceilings, doors, and trim. Interior work covers both residential rooms and commercial spaces.\n\nOwner Quinzale Taylor's experience correcting workmanship problems means we know what poor preparation looks like and how to fix it.",
    },
    capabilities: [
      "Interior wall painting",
      "Ceiling painting",
      "Door and trim painting",
      "Surface scraping and patching",
      "Drywall repair",
      "Sanding and priming",
      "Correcting surface imperfections before painting",
      "Brush, roller, and cordless spray application",
    ],
    related: {
      lead: "Interior painting is available for",
      links: [
        { label: "homes and residential projects", href: "/services/residential-painting" },
        { label: "offices and commercial spaces", href: "/services/commercial-painting" },
      ],
    },
    benefits: [
      {
        title: "Proper Surface Preparation",
        description: "Scraping, patching, drywall repair, sanding, and priming come before paint.",
      },
      {
        title: "Smooth, Consistent Finishes",
        description: "Brush, roller, and cordless spray application for even coverage.",
      },
      {
        title: "Homes and Commercial Spaces",
        description: "Interior painting for both residential and commercial properties.",
      },
    ],
    process: SHARED_PROCESS,
    gallery: [PHOTOS.tealBedroom, PHOTOS.windowTrim, PHOTOS.staircase, PHOTOS.livingBlueLadder],
    ctaBody:
      "Tell us which rooms or spaces you'd like painted and what shape the walls and ceilings are in. We'll provide a free estimate.",
    faqs: [
      {
        q: "What does interior painting preparation involve?",
        a: "It depends on the surfaces. Preparation can include scraping, patching, drywall repair, sanding, and priming. We'll talk through what your walls and ceilings need during your free estimate.",
      },
      {
        q: "Can you repair drywall before painting?",
        a: "Yes. Drywall repair and patching are part of our interior preparation, so damaged areas are smooth and ready before paint goes on. The before-and-after photos below show a ceiling and wall repair at the repair stage.",
      },
      {
        q: "How do you apply interior paint?",
        a: "By brush and roller, with cordless spray used where it suits the job. The method depends on the surface and the space.",
      },
      {
        q: "Do you paint doors and trim?",
        a: "Yes. Doors and trim painting is part of our interior painting service, applied by brush and roller for smooth, clean results.",
      },
      {
        q: "What affects the cost of interior painting?",
        a: "The number and size of rooms, the condition of walls and ceilings, how much repair and preparation is needed, and whether doors and trim are included. Request a free estimate and we'll discuss your project.",
      },
      {
        q: "Do you paint both homes and commercial interiors?",
        a: "Yes. Painting P.A. paints residential and commercial interiors in Pittsburgh and Allegheny County.",
      },
    ],
    heroImage: IMAGES.interior,
    heroAlt: PHOTOS.tealBedroom.alt,
    showBeforeAfter: true,
  },

  exterior: {
    slug: "exterior-painting",
    path: "/services/exterior-painting",
    title: "Exterior Painting",
    metaTitle: "Exterior Painters in Pittsburgh, PA | Painting P.A.",
    h1: "Exterior Painting Contractors in Pittsburgh, PA",
    eyebrow: "Exterior Painting Services",
    shortDescription:
      "Professional exterior painting in Pittsburgh and Allegheny County, starting with thorough surface preparation.",
    intro:
      "Exterior paint does two jobs: it improves how your property looks and it protects the surfaces underneath. Painting P.A. starts with thorough preparation, then applies exterior paint with skilled workmanship on homes and commercial properties in Pittsburgh and Allegheny County.",
    cardDescription:
      "For homes and commercial properties with peeling or worn paint: scraping, sanding, patching, priming, and power washing as part of preparation.",
    metaDescription:
      "Professional exterior painting in Pittsburgh and Allegheny County. Thorough surface preparation and skilled paint application. Request a free estimate.",
    explanation: {
      title: "Preparation That Protects the Finish",
      body: "Pittsburgh-area exteriors deal with rain, snow, and wide temperature swings, and moisture can work behind paint that was applied to dirty, loose, or damaged surfaces. How well new exterior paint performs starts with preparation.\n\nPainting P.A. scrapes away loose and peeling paint, sands and patches surfaces, applies primer, and power washes as part of preparation before applying exterior paint by brush, roller, or spray. Weather and temperature also affect when exterior painting can be done, and we'll talk through timing with you during your estimate.\n\nThe result enhances your property's appearance and protects painted surfaces. Power washing is part of our painting preparation, not a standalone service.",
    },
    capabilities: [
      "Surface scraping of peeling and loose paint",
      "Sanding and patching",
      "Priming",
      "Power washing as part of preparation",
      "Exterior paint application",
      "Brush, roller, and spray application",
    ],
    related: {
      lead: "Exterior painting is available for",
      links: [
        { label: "homes and residential properties", href: "/services/residential-painting" },
        { label: "commercial properties", href: "/services/commercial-painting" },
      ],
    },
    benefits: [
      {
        title: "Thorough Surface Preparation",
        description:
          "Scraping, sanding, patching, priming, and power washing prepare the surface before paint.",
      },
      {
        title: "Enhanced Appearance",
        description: "A fresh, clean exterior finish improves how your property looks.",
      },
      {
        title: "Quality Application",
        description: "Exterior paint applied by brush, roller, and spray for even coverage.",
      },
    ],
    process: SHARED_PROCESS,
    gallery: [PHOTOS.porchFloor, PHOTOS.garageDoors, PHOTOS.entryDoorsCloseup, PHOTOS.orangeDoor],
    ctaBody:
      "Tell us about your property and what the exterior paint looks like now. We'll discuss the preparation it needs and provide a free estimate.",
    faqs: [
      {
        q: "Why does surface preparation matter for exterior painting?",
        a: "New paint can only hold as well as the surface beneath it. Scraping loose paint, sanding, patching, priming, and power washing give the paint a clean, sound surface to bond to.",
      },
      {
        q: "Is power washing part of exterior painting?",
        a: "Yes. Power washing is included as part of the surface preparation for exterior painting projects. It is not offered as a standalone service.",
      },
      {
        q: "How do weather conditions affect exterior painting?",
        a: "Moisture and temperature affect when exterior painting can be done and how surfaces need to be prepared. We'll discuss timing and conditions with you when you request an estimate.",
      },
      {
        q: "What are signs my exterior may need repainting?",
        a: "Common signs include peeling or flaking paint, faded or chalky color, cracked or bare patches, and worn trim. A free estimate lets us look at what your exterior needs.",
      },
      {
        q: "What affects the scope of an exterior painting project?",
        a: "The size of the property, the condition of the existing paint, how much scraping, patching, and priming is needed, and the surfaces involved. Request a free estimate and we'll talk through your property.",
      },
      {
        q: "How do I get an exterior painting estimate?",
        a: "Request a free estimate with the form on our home page or call (412) 758-5021. We'll talk through your property and provide an estimate.",
      },
    ],
    heroImage: IMAGES.exterior,
    heroAlt: PHOTOS.exteriorGreen.alt,
  },
} satisfies Record<ServiceKey, ServiceConfig>;

// Apply optional title/description overrides from site.config.json.
export const SERVICES = Object.fromEntries(
  Object.entries(BASE_SERVICES).map(([key, base]) => {
    const o = siteConfig.services.overrides[key as ServiceKey] ?? {};
    return [
      key,
      {
        ...base,
        ...(o.title ? { title: o.title } : {}),
        ...(o.shortDescription ? { shortDescription: o.shortDescription } : {}),
      },
    ];
  }),
) as Record<ServiceKey, ServiceConfig>;

export function isServiceEnabled(key: ServiceKey) {
  return siteConfig.services.enabled.includes(key);
}

// Ordered list for the header dropdown, footer links, and the home services grid.
export const SERVICE_LIST: ServiceConfig[] = siteConfig.services.enabled.map((k) => SERVICES[k]);
