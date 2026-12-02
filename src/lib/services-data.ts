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
  eyebrow: string;
  shortDescription: string;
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
    eyebrow: "Commercial Painting Services",
    shortDescription:
      "Professional painting for commercial properties, offices, and new construction projects, with skilled workmanship, thorough preparation, and a professional finish.",
    metaDescription:
      "Commercial painting in Pittsburgh, PA for offices and new construction. Meticulous prep, professional finishes. Insured, MBE certified. Free estimates.",
    explanation: {
      title: "Skilled Workmanship for Commercial Properties",
      body: "Painting P.A. provides commercial painting for offices, commercial properties, and new construction projects in Pittsburgh and Allegheny County. Owner Quinzale Taylor's more than ten years in the trade include identifying and correcting workmanship issues on new construction projects, which is why thorough preparation and attention to detail come first on every commercial job. The result is a clean, professional finish that reflects well on your property.",
    },
    capabilities: [
      "Interior walls, ceilings, doors, and trim",
      "Surface scraping, patching, sanding, and priming",
      "Brush, roller, and cordless spray application",
      "Correction of workmanship issues on new construction",
    ],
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
        title: "A Professional Finish",
        description:
          "Clean lines, even coverage, and attention to detail on walls, ceilings, doors, and trim.",
      },
    ],
    process: SHARED_PROCESS,
    gallery: [
      PHOTOS.commercialBlueAccent,
      PHOTOS.commercialBlueDoorway,
      PHOTOS.commercialWindowFrame,
      PHOTOS.commercialBlackDoor,
    ],
    faqs: [
      {
        q: "What types of commercial properties do you paint?",
        a: "Painting P.A. paints commercial properties, offices, and new construction projects in Pittsburgh and Allegheny County. Call or request a free estimate to talk through your property and what needs to be painted.",
      },
      {
        q: "Do you provide free estimates for commercial painting?",
        a: "Yes. Estimates are free. Tell us about your space and the scope of the work, and we'll discuss the details and provide an estimate before any work moves forward.",
      },
    ],
    heroImage: IMAGES.commercial,
    heroAlt: PHOTOS.commercialOffice.alt,
  },

  residential: {
    slug: "residential-painting",
    path: "/services/residential-painting",
    title: "Residential Painting",
    eyebrow: "Residential Painting Services",
    shortDescription:
      "Professional painting that improves the appearance and condition of homes throughout Pittsburgh and Allegheny County, with careful preparation and fair pricing.",
    metaDescription:
      "Residential painting in Pittsburgh, PA and Allegheny County. Careful prep, quality workmanship, fair pricing. Insured, MBE certified. Free estimates.",
    explanation: {
      title: "Painting That Respects Your Home",
      body: "Painting P.A. helps Pittsburgh-area homeowners improve both the appearance and the condition of their homes. Every project begins with careful surface preparation and is carried out with respect for your property, from the first brush stroke to the final detail. Whether you are refreshing a room or painting the inside and outside of your home, you get quality workmanship at a fair price.",
    },
    capabilities: [
      "Interior rooms, ceilings, doors, and trim",
      "Exterior painting for homes",
      "Surface scraping, patching, sanding, and priming",
      "Brush, roller, and spray application",
    ],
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
    faqs: [
      {
        q: "What areas do you serve for residential painting?",
        a: "Painting P.A. serves homeowners in Pittsburgh and throughout Allegheny County, PA.",
      },
      {
        q: "How do I get an estimate for my home?",
        a: "Request a free estimate with the form on our home page or call (412) 758-5021. Tell us what you would like painted and we'll discuss your project and provide an estimate.",
      },
    ],
    heroImage: IMAGES.residential,
    heroAlt: PHOTOS.livingRoomBlue.alt,
  },

  interior: {
    slug: "interior-painting",
    path: "/services/interior-painting",
    title: "Interior Painting",
    eyebrow: "Interior Painting Services",
    shortDescription:
      "Professional interior painting for homes and commercial spaces, with smooth, consistent finishes and proper surface preparation.",
    metaDescription:
      "Interior painting in Pittsburgh, PA for homes and commercial spaces. Drywall repair, patching, priming, smooth finishes. Insured, MBE certified. Free estimates.",
    explanation: {
      title: "Smooth Finishes Start With Preparation",
      body: "A smooth, consistent interior finish depends on what happens before the paint goes on. Painting P.A. scrapes and patches imperfections, repairs drywall, sands, and primes so walls, ceilings, doors, and trim are ready for paint. Paint is applied by brush and roller, with cordless spray where it suits the job, for residential and commercial interiors across Pittsburgh and Allegheny County.",
    },
    capabilities: [
      "Wall and ceiling painting",
      "Surface scraping and patching",
      "Drywall repair",
      "Sanding and priming",
      "Doors and trim painting",
      "Brush and roller application",
      "Cordless spray application",
    ],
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
    faqs: [
      {
        q: "What does interior painting preparation involve?",
        a: "It depends on the surfaces. Preparation can include scraping, patching, drywall repair, sanding, and priming. We'll talk through what your walls and ceilings need during your free estimate.",
      },
      {
        q: "Do you paint doors and trim?",
        a: "Yes. Doors and trim painting is part of our interior painting service, applied by brush and roller for smooth, clean results.",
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
    eyebrow: "Exterior Painting Services",
    shortDescription:
      "Professional exterior painting that enhances the appearance of your property and protects painted surfaces, starting with thorough preparation.",
    metaDescription:
      "Exterior painting in Pittsburgh, PA and Allegheny County. Scraping, power washing prep, priming, and quality paint application. Insured, MBE certified. Free estimates.",
    explanation: {
      title: "Preparation That Protects the Finish",
      body: "Exterior paint works hard, and how well it performs starts with preparation. Painting P.A. scrapes, sands, and patches surfaces, applies primer, and power washes as part of the preparation process before applying exterior paint by brush, roller, or spray. The result enhances your property's appearance and protects painted surfaces on Pittsburgh-area homes and commercial properties.",
    },
    capabilities: [
      "Surface scraping",
      "Sanding and patching",
      "Priming",
      "Power washing as part of preparation",
      "Exterior paint application",
      "Brush, roller, and spray application",
    ],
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
    faqs: [
      {
        q: "Is power washing part of exterior painting?",
        a: "Yes. Power washing is included as part of the surface preparation for exterior painting projects.",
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
