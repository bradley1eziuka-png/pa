// ───────────────────────────────────────────────────────────────────────────
// Service area pages.
//
// Only Pittsburgh and Allegheny County are confirmed by the owner. The five
// municipality pages are fully written but UNPUBLISHED: they return a 404 in
// production, are not in the sitemap, and are not linked anywhere. To publish
// one after the owner confirms coverage, add its slug to
// src/config/site.config.json → areaPages.published (and review its copy).
//
// Content rules (do not break these when editing):
//  - No invented customers, projects, offices, testimonials, or years of
//    experience in a specific municipality.
//  - No local facts or history. Where a page speaks to a kind of property,
//    it is phrased conditionally ("if your home has…"), never as a claim
//    about the town.
//  - Photos carry no location, date, or company attribution.
//  - Each municipality page has its own angle and its own FAQs. Do not clone
//    one page and swap the name.
// ───────────────────────────────────────────────────────────────────────────

import { siteConfig } from "@/config";
import { PHOTOS, type Photo } from "./media";

export type AreaSection = {
  key: "commercial" | "residential" | "interior" | "exterior";
  title: string;
  body: string;
};

export type AreaConfig = {
  slug: string;
  path: string;
  name: string;
  type: "county" | "municipality";
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  intro: string;
  heroPhoto: Photo;
  // Service sections, in display order (the page's emphasis comes first).
  sections: AreaSection[];
  prep: { title: string; body: string; points: string[] };
  why: { title: string; items: { title: string; description: string }[] };
  gallery: Photo[];
  faqs: { q: string; a: string }[];
  ctaBody: string;
};

const SHARED_POINTS = [
  "Scraping and patching",
  "Drywall repair",
  "Sanding and priming",
  "Power washing as part of exterior preparation",
  "Brush, roller, and cordless spray application",
];

export const AREAS: AreaConfig[] = [
  // ── Allegheny County (confirmed) ─────────────────────────────────────────
  {
    slug: "allegheny-county",
    path: "/service-areas/allegheny-county",
    name: "Allegheny County",
    type: "county",
    metaTitle: "Painters in Allegheny County, PA | Painting P.A.",
    metaDescription:
      "Residential and commercial painters serving Allegheny County, PA. Interior and exterior painting, careful preparation, MBE certified, insured. Free estimates.",
    h1: "Painting Contractors in Allegheny County, PA",
    eyebrow: "Allegheny County Painting Services",
    intro:
      "Painting P.A. is a Pittsburgh-based painting contractor serving homeowners, business owners, property managers, and general contractors throughout Allegheny County. With over 10 years of industry experience, our work centers on careful surface preparation, precise application, and finishes that look professional. Estimates are free.",
    heroPhoto: PHOTOS.tealBedroom,
    sections: [
      {
        key: "commercial",
        title: "Commercial Painting in Allegheny County",
        body: "Business owners, property managers, and general contractors across the county can request commercial painting for offices, commercial properties, and new construction projects, both interior and exterior. Owner Quinzale Taylor's experience includes identifying and correcting workmanship issues on new construction, so preparation and detail come first. Painting P.A. is an insured, MBE-certified company, which matters to organizations that want to work with a minority-owned business.",
      },
      {
        key: "residential",
        title: "Residential Painting for County Homeowners",
        body: "Homeowners can request painting for the rooms and exteriors that need attention, from outdated colors to worn, peeling, or damaged surfaces. Every home project starts with preparation and is carried out with care for your property, at a fair price.",
      },
      {
        key: "interior",
        title: "Interior Painting",
        body: "Walls, ceilings, doors, and trim for homes and commercial spaces, with drywall repair, patching, sanding, and priming done before paint so finishes look smooth and consistent.",
      },
      {
        key: "exterior",
        title: "Exterior Painting",
        body: "Scraping, sanding, patching, priming, and power washing as part of preparation, followed by exterior paint applied by brush, roller, or spray, to improve appearance and protect painted surfaces.",
      },
    ],
    prep: {
      title: "Preparation Is Where Good Paint Jobs Start",
      body: "Most paint problems trace back to what happened before the paint went on. Wherever your property is in Allegheny County, the process is the same: look at the surfaces, repair what is damaged, and prepare them properly before applying paint.",
      points: SHARED_POINTS,
    },
    why: {
      title: "Why Allegheny County Property Owners Call Painting P.A.",
      items: [
        {
          title: "10+ Years of Industry Experience",
          description:
            "Owner Quinzale Taylor brings more than a decade of trade experience to every residential and commercial project. Painting P.A. was founded in 2022.",
        },
        {
          title: "Experience Correcting Workmanship Issues",
          description:
            "Including on new construction projects, which shapes how we prepare and finish every surface.",
        },
        {
          title: "MBE Certified and Insured",
          description:
            "A Minority Business Enterprise with business insurance, serving homes and commercial properties.",
        },
        {
          title: "Fair Pricing, Free Estimates",
          description:
            "Skilled craftsmanship without unnecessary costs, and an estimate before any work moves forward.",
        },
      ],
    },
    gallery: [
      PHOTOS.commercialBlueDoorway,
      PHOTOS.tealBedroom,
      PHOTOS.garageDoors,
      PHOTOS.entryDoorsDetail,
    ],
    faqs: [
      {
        q: "What areas does Painting P.A. serve?",
        a: "Painting P.A. serves Pittsburgh and Allegheny County, Pennsylvania. If you aren't sure your property is in our area, call (412) 758-5021 or send an estimate request and we'll let you know.",
      },
      {
        q: "Do you paint both homes and commercial properties in the county?",
        a: "Yes. Painting P.A. provides residential and commercial painting, including interior and exterior projects, throughout Pittsburgh and Allegheny County.",
      },
      {
        q: "How do I get a painting estimate in Allegheny County?",
        a: "Estimates are free. Send the estimate request form on this page or call (412) 758-5021. Tell us what you'd like painted, whether it's interior, exterior, or both, and anything you've noticed about the surfaces.",
      },
      {
        q: "Do you handle surface repair before painting?",
        a: "Yes. Scraping, patching, drywall repair, sanding, and priming are part of our preparation, and power washing is included as part of exterior preparation.",
      },
      {
        q: "Do you work with general contractors and property managers?",
        a: "Yes. Commercial painting is a core part of the business, including new construction projects. Tell us about the property and the scope when you request an estimate.",
      },
    ],
    ctaBody:
      "Tell us about your property anywhere in Allegheny County. We'll discuss the project and provide a free estimate.",
  },

  // ── Municipality pages (UNPUBLISHED until the owner confirms coverage) ───
  {
    slug: "mount-lebanon",
    path: "/service-areas/mount-lebanon",
    name: "Mount Lebanon",
    type: "municipality",
    metaTitle: "Painters in Mount Lebanon, PA | Painting P.A.",
    metaDescription:
      "Interior-focused residential painting for Mount Lebanon, PA homeowners: walls, ceilings, doors, trim, and drywall repair. Insured, MBE certified. Free estimates.",
    h1: "Painters in Mount Lebanon, PA",
    eyebrow: "Mount Lebanon Painting Services",
    intro:
      "Planning to repaint the inside of your Mount Lebanon home? Painting P.A. specializes in the preparation that makes interior paint look right: repairing, patching, sanding, and priming walls, ceilings, doors, and trim before the first coat. Estimates are free.",
    heroPhoto: PHOTOS.bedroomBlue,
    sections: [
      {
        key: "interior",
        title: "Interior Painting for Mount Lebanon Homes",
        body: "If your home has scuffed walls, stained ceilings, or doors and trim that have seen better days, interior painting is often the fastest way to make rooms feel new. We paint walls, ceilings, doors, and trim, and handle the drywall repair and patching that has to happen first.",
      },
      {
        key: "residential",
        title: "Residential Painting",
        body: "Refreshing a few rooms or repainting an entire house, your home is treated with care, from protecting your furnishings to paying attention to the details at the end.",
      },
      {
        key: "exterior",
        title: "Exterior Painting",
        body: "When siding, trim, or doors show peeling or fading, we scrape, sand, patch, prime, and power wash as part of preparation before painting the exterior.",
      },
      {
        key: "commercial",
        title: "Commercial Painting",
        body: "Business owners and property managers can also request commercial interior and exterior painting, including office spaces.",
      },
    ],
    prep: {
      title: "Interior Painting That Starts With Repair",
      body: "A smooth wall depends on the work done before painting. If you see cracks, nail pops, patched spots, or damaged ceilings, tell us when you request an estimate and we'll talk through what repair they need.",
      points: SHARED_POINTS,
    },
    why: {
      title: "What Mount Lebanon Homeowners Can Expect",
      items: [
        {
          title: "Preparation First",
          description: "Scraping, patching, drywall repair, sanding, and priming before paint.",
        },
        {
          title: "Clean, Careful Work",
          description: "Attention to detail on walls, ceilings, doors, trim, and edges.",
        },
        {
          title: "Fair Pricing",
          description: "Professional craftsmanship without unnecessary costs.",
        },
      ],
    },
    gallery: [PHOTOS.windowTrim, PHOTOS.staircase, PHOTOS.stairwell, PHOTOS.livingBlueLadder],
    faqs: [
      {
        q: "Do you paint doors and trim in Mount Lebanon homes?",
        a: "Yes. Doors and trim painting is part of our interior painting service, applied by brush and roller for clean results.",
      },
      {
        q: "Can you repair damaged walls before painting?",
        a: "Yes. Patching and drywall repair are part of our preparation so damaged walls and ceilings are smooth before paint goes on.",
      },
      {
        q: "Can you paint just a few rooms?",
        a: "Yes. Tell us which rooms you're considering when you request an estimate.",
      },
      {
        q: "How do I request an estimate for a Mount Lebanon home?",
        a: "Use the estimate form on this page or call (412) 758-5021. Estimates are free.",
      },
    ],
    ctaBody:
      "Tell us which rooms you'd like painted and what shape the walls and ceilings are in. We'll provide a free estimate.",
  },
  {
    slug: "bethel-park",
    path: "/service-areas/bethel-park",
    name: "Bethel Park",
    type: "municipality",
    metaTitle: "Exterior Painters in Bethel Park, PA | Painting P.A.",
    metaDescription:
      "Exterior and residential painters for Bethel Park, PA. Scraping, priming, power washing prep, and careful paint application. Insured, MBE certified. Free estimates.",
    h1: "Exterior and Residential Painters in Bethel Park, PA",
    eyebrow: "Bethel Park Painting Services",
    intro:
      "Peeling paint, faded siding, or a worn front door? Painting P.A. paints home exteriors in Bethel Park with thorough preparation first, so new paint has a clean, sound surface to hold onto. Estimates are free.",
    heroPhoto: PHOTOS.exteriorGreen,
    sections: [
      {
        key: "exterior",
        title: "Exterior Painting for Bethel Park Homes",
        body: "Exterior paint is exposed to rain, snow, and temperature swings. We scrape away loose and peeling paint, sand and patch, prime, and power wash as part of preparation, then apply paint by brush, roller, or spray. Weather affects timing, and we'll discuss that with you during the estimate.",
      },
      {
        key: "residential",
        title: "Residential Painting",
        body: "Many exterior projects include doors, trim, porches, or garage doors. Tell us everything you'd like painted and we'll estimate the whole project together.",
      },
      {
        key: "interior",
        title: "Interior Painting",
        body: "If you'd like the inside of your home painted too, we paint walls, ceilings, doors, and trim with the same attention to preparation.",
      },
      {
        key: "commercial",
        title: "Commercial Painting",
        body: "Commercial property owners and general contractors can request interior and exterior painting for commercial properties and new construction.",
      },
    ],
    prep: {
      title: "Why Exterior Preparation Matters",
      body: "Paint over dirt, loose paint, or damaged surfaces will not hold well. Power washing is part of our exterior preparation, not a standalone service, followed by scraping, sanding, patching, and priming.",
      points: [
        "Scraping of peeling and loose paint",
        "Sanding and patching",
        "Priming",
        "Power washing as part of preparation",
        "Brush, roller, and spray application",
      ],
    },
    why: {
      title: "What Bethel Park Homeowners Can Expect",
      items: [
        {
          title: "Thorough Exterior Prep",
          description: "Scraping, sanding, patching, priming, and power washing before paint.",
        },
        {
          title: "Honest Scope",
          description:
            "We tell you what the surfaces need so your estimate reflects the real project.",
        },
        {
          title: "Fair Pricing",
          description: "Skilled craftsmanship at a fair price.",
        },
      ],
    },
    gallery: [PHOTOS.garageDoors, PHOTOS.porchFloor, PHOTOS.orangeDoor, PHOTOS.exteriorGreen],
    faqs: [
      {
        q: "What are signs my home's exterior needs repainting?",
        a: "Common signs include peeling or flaking paint, faded or chalky color, cracked or bare patches, and worn trim.",
      },
      {
        q: "Is power washing included?",
        a: "Power washing is included as part of exterior painting preparation. It is not offered as a standalone service.",
      },
      {
        q: "Does weather affect when you can paint?",
        a: "Yes. Moisture and temperature affect when exterior painting can be done. We'll discuss timing with you when you request an estimate.",
      },
      {
        q: "Can you paint porches, doors, and garage doors?",
        a: "Doors, trim, and porch surfaces are part of exterior painting projects. Tell us what you have in mind when you request an estimate.",
      },
    ],
    ctaBody:
      "Tell us about your home and what the exterior paint looks like now. We'll discuss the preparation it needs and provide a free estimate.",
  },
  {
    slug: "upper-st-clair",
    path: "/service-areas/upper-st-clair",
    name: "Upper St. Clair",
    type: "municipality",
    metaTitle: "House Painters in Upper St. Clair, PA | Painting P.A.",
    metaDescription:
      "Residential painters for Upper St. Clair, PA: whole-home interior and exterior painting with careful preparation and fair pricing. Insured, MBE certified. Free estimates.",
    h1: "House Painters in Upper St. Clair, PA",
    eyebrow: "Upper St. Clair Painting Services",
    intro:
      "Painting a larger home takes planning. Painting P.A. paints the interior and exterior of Upper St. Clair homes with one consistent standard of preparation and finish, so a multi-room or whole-house project stays organized from estimate to final detail.",
    heroPhoto: PHOTOS.livingRoomBlue,
    sections: [
      {
        key: "residential",
        title: "Whole-Home Residential Painting",
        body: "If you're painting many rooms, or both the inside and outside of your home, you can get one estimate for the whole project instead of coordinating several. We discuss the scope, the preparation each surface needs, and the finish you want.",
      },
      {
        key: "interior",
        title: "Interior Painting",
        body: "Entryways, stairwells, living areas, bedrooms, doors, and trim: we paint the spaces you see every day, with drywall repair, patching, sanding, and priming first.",
      },
      {
        key: "exterior",
        title: "Exterior Painting",
        body: "We scrape, sand, patch, prime, and power wash as part of preparation before painting the exterior, to improve appearance and protect painted surfaces.",
      },
      {
        key: "commercial",
        title: "Commercial Painting",
        body: "Business owners and property managers can request commercial interior and exterior painting, including office spaces.",
      },
    ],
    prep: {
      title: "Consistent Preparation Across the Whole Project",
      body: "On a large project, consistency matters. Each surface gets the preparation it needs, whether that is patching a wall, sanding trim, or priming a bare area, so the finished home looks uniform.",
      points: SHARED_POINTS,
    },
    why: {
      title: "What Upper St. Clair Homeowners Can Expect",
      items: [
        {
          title: "One Estimate for the Whole Project",
          description: "Interior, exterior, or both, discussed and estimated together.",
        },
        {
          title: "Respect for Your Home",
          description: "Care for your furnishings and attention to detail at every stage.",
        },
        {
          title: "Fair Pricing",
          description: "Quality workmanship without unnecessary costs.",
        },
      ],
    },
    gallery: [
      PHOTOS.stairwellGlass,
      PHOTOS.livingRoomBlue,
      PHOTOS.entryDoorsDetail,
      PHOTOS.tealBedroom,
    ],
    faqs: [
      {
        q: "Can you paint the whole house?",
        a: "Yes. Painting P.A. paints home interiors and exteriors. Tell us the scope and we'll provide one estimate.",
      },
      {
        q: "How should I prepare my home for an estimate?",
        a: "You don't need to do anything special. Tell us which areas you'd like painted and any damage you've noticed. Photos are helpful but not required.",
      },
      {
        q: "Do you protect furniture and floors?",
        a: "Protecting your property is part of our approach. We'll discuss the details of your project during the estimate.",
      },
      {
        q: "How do I request an estimate for an Upper St. Clair home?",
        a: "Use the estimate form on this page or call (412) 758-5021. Estimates are free.",
      },
    ],
    ctaBody:
      "Tell us what you'd like painted, inside and out. We'll discuss the scope and provide one free estimate.",
  },
  {
    slug: "monroeville",
    path: "/service-areas/monroeville",
    name: "Monroeville",
    type: "municipality",
    metaTitle: "Commercial Painters in Monroeville, PA | Painting P.A.",
    metaDescription:
      "Commercial painting contractors for Monroeville, PA: offices, commercial properties, and new construction. Skilled prep, MBE certified, insured. Free estimates.",
    h1: "Commercial Painting Contractors in Monroeville, PA",
    eyebrow: "Monroeville Painting Services",
    intro:
      "Business owners, property managers, and general contractors in Monroeville need painting that is finished right and finished professionally. Painting P.A. provides commercial interior and exterior painting with the preparation and attention to detail that come from experience correcting workmanship issues on new construction.",
    heroPhoto: PHOTOS.commercialOffice,
    sections: [
      {
        key: "commercial",
        title: "Commercial Painting in Monroeville",
        body: "We paint offices, commercial properties, and new construction projects, including walls, ceilings, doors, and trim. Commercial painting needs clear scope and precise work, so we talk through the details of your property before providing an estimate.",
      },
      {
        key: "interior",
        title: "Commercial Interior Painting",
        body: "Office walls, ceilings, doors, and trim, with patching and drywall repair first. Brush, roller, and cordless spray application depending on the space.",
      },
      {
        key: "exterior",
        title: "Commercial Exterior Painting",
        body: "Exterior surfaces are scraped, sanded, patched, primed, and power washed as part of preparation before paint is applied.",
      },
      {
        key: "residential",
        title: "Residential Painting",
        body: "Painting P.A. also paints homes. Homeowners can request interior and exterior painting with the same careful preparation.",
      },
    ],
    prep: {
      title: "Correcting Problems Before They Reach the Finish",
      body: "New construction and prior paint jobs can leave workmanship issues behind: uneven patches, rough surfaces, or missed areas. Owner Quinzale Taylor's experience identifying and correcting these issues informs how we prepare and finish every commercial surface.",
      points: SHARED_POINTS,
    },
    why: {
      title: "What Monroeville Businesses Can Expect",
      items: [
        {
          title: "MBE Certified",
          description:
            "A Minority Business Enterprise, relevant to organizations that want to work with minority-owned businesses.",
        },
        {
          title: "Insured",
          description:
            "An insured business. If your property has specific insurance requirements, mention them when you request an estimate.",
        },
        {
          title: "New Construction Experience",
          description: "Hands-on experience identifying and correcting workmanship issues.",
        },
      ],
    },
    gallery: [
      PHOTOS.commercialBlueAccent,
      PHOTOS.commercialWindowFrame,
      PHOTOS.commercialBlackDoor,
      PHOTOS.commercialOffice,
    ],
    faqs: [
      {
        q: "What information do you need for a commercial painting estimate?",
        a: "The type of property, the areas to be painted, the surfaces involved, any known repair issues, and your preferred timing. Photos are helpful but not required.",
      },
      {
        q: "Do you paint new construction?",
        a: "Yes. Painting P.A. paints new construction projects, and owner Quinzale Taylor has experience identifying and correcting workmanship issues on them.",
      },
      {
        q: "Is Painting P.A. MBE certified?",
        a: "Yes. Painting P.A. is a Minority Business Enterprise (MBE) certified company.",
      },
      {
        q: "Do you offer commercial exterior painting?",
        a: "Yes, as well as interior painting. Tell us about your property when you request an estimate.",
      },
    ],
    ctaBody:
      "Tell us about your commercial property and what needs painting. We'll discuss the scope and provide a free estimate.",
  },
  {
    slug: "sewickley",
    path: "/service-areas/sewickley",
    name: "Sewickley",
    type: "municipality",
    metaTitle: "Painters in Sewickley, PA | Painting P.A.",
    metaDescription:
      "Detail-focused painters for Sewickley, PA homes: doors, trim, porches, and exteriors with careful prep and clean lines. Insured, MBE certified. Free estimates.",
    h1: "Detail-Focused Painters in Sewickley, PA",
    eyebrow: "Sewickley Painting Services",
    intro:
      "Some homes are all about the details: paneled doors, window casings, porch railings, and trim. Painting P.A. paints Sewickley homes with the careful preparation and clean lines that detail work demands. Estimates are free.",
    heroPhoto: PHOTOS.entryDoorsCloseup,
    sections: [
      {
        key: "exterior",
        title: "Exterior Details and Curb Appeal",
        body: "If your home has porch railings, balusters, shutters, or trimmed doors, the finish depends on careful scraping, sanding, and priming around every edge. We prepare those surfaces first and paint them with attention to the detail.",
      },
      {
        key: "residential",
        title: "Residential Painting",
        body: "Whether you are painting one front door or the whole house, we approach the project with care for your property and a fair price.",
      },
      {
        key: "interior",
        title: "Interior Trim, Doors, and Walls",
        body: "Doors, casings, baseboards, and walls get clean, even coverage, applied by brush and roller with cordless spray where it suits the job.",
      },
      {
        key: "commercial",
        title: "Commercial Painting",
        body: "Business owners and property managers can request commercial interior and exterior painting.",
      },
    ],
    prep: {
      title: "Detail Work Starts With Preparation",
      body: "Painted trim and paneled doors show every shortcut. Surfaces are scraped, sanded, patched where needed, and primed so paint lines come out crisp and the finish holds up.",
      points: SHARED_POINTS,
    },
    why: {
      title: "What Sewickley Homeowners Can Expect",
      items: [
        {
          title: "Precision on Trim and Doors",
          description: "Clean lines and smooth finishes on detailed surfaces.",
        },
        {
          title: "Careful Preparation",
          description: "Scraping, sanding, patching, and priming before paint.",
        },
        {
          title: "Fair Pricing",
          description: "Skilled craftsmanship without unnecessary costs.",
        },
      ],
    },
    gallery: [PHOTOS.entryDoorsDetail, PHOTOS.porchFloor, PHOTOS.windowTrim, PHOTOS.orangeDoor],
    faqs: [
      {
        q: "Can you paint detailed doors and trim?",
        a: "Yes. Doors and trim, including panel details, are part of our painting services, with careful preparation first.",
      },
      {
        q: "Do you paint porches and railings?",
        a: "Porch surfaces and railings are part of exterior painting projects. Describe what you'd like painted when you request an estimate.",
      },
      {
        q: "Can you paint only the front door and trim?",
        a: "Yes. Tell us the scope you have in mind and we'll provide an estimate.",
      },
      {
        q: "How do I request an estimate for a Sewickley home?",
        a: "Use the estimate form on this page or call (412) 758-5021. Estimates are free.",
      },
    ],
    ctaBody:
      "Tell us about the doors, trim, and exterior details you'd like painted. We'll provide a free estimate.",
  },
];

const published = new Set(siteConfig.areaPages.published);

export function isAreaPublished(slug: string) {
  return published.has(slug);
}

export function getArea(slug: string) {
  return AREAS.find((a) => a.slug === slug);
}

export const PUBLISHED_AREAS = AREAS.filter((a) => published.has(a.slug));
