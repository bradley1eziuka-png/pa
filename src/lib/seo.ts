// SEO helpers: per-page head tags (title, description, canonical, Open Graph,
// Twitter) and HousePainter structured data, all driven by site.config.json.
//
// The business has no production domain yet. Until seo.siteUrl is set, every
// page is emitted with noindex so a preview deployment can never be indexed
// as the production site, and canonical / og:url are omitted.
import { DEFAULT_CONTENT } from "@/config/defaults";
import { siteConfig } from "@/config";
import { BUSINESS_NAME, BUSINESS_PHONE, LOCATION_LABEL, SITE_URL } from "./site-config";
import { SERVICE_LIST, type ServiceConfig } from "./services-data";
import type { AreaConfig } from "./service-areas";

const { business, seo } = siteConfig;

// One stable entity identifier shared by every page's structured data.
const BUSINESS_ID = () => (SITE_URL ? `${SITE_URL}/#business` : "#business");

// Indexing is allowed only once a production domain is configured.
export const INDEXABLE = Boolean(SITE_URL);

function absolute(pathOrUrl: string) {
  if (!pathOrUrl) return "";
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return SITE_URL ? `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}` : pathOrUrl;
}

export const HOME_TITLE =
  seo.title ||
  `Painting Contractors${LOCATION_LABEL ? ` in ${LOCATION_LABEL}` : ""} | ${BUSINESS_NAME}`;
export const HOME_DESCRIPTION = seo.description || DEFAULT_CONTENT.seo.description;

export const ROBOTS_META = INDEXABLE ? [] : [{ name: "robots", content: "noindex, nofollow" }];

export function pageHead({
  title,
  description,
  path,
  image,
  jsonLd,
  noindex,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  jsonLd?: string | string[];
  noindex?: boolean;
}) {
  const ogImage = absolute(seo.ogImage || image || "/og-image.jpg");
  const url = SITE_URL ? `${SITE_URL}${path}` : "";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...ROBOTS_META,
      ...(noindex && INDEXABLE ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: ogImage },
      {
        property: "og:image:alt",
        content: `${BUSINESS_NAME} — painting contractor in Pittsburgh, PA`,
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: BUSINESS_NAME },
      { property: "og:locale", content: seo.locale },
      ...(url ? [{ property: "og:url", content: url }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
    ...(jsonLd
      ? {
          scripts: (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).map((children) => ({
            type: "application/ld+json",
            children,
          })),
        }
      : {}),
  };
}

// schema.org HousePainter (a LocalBusiness subtype). Only fields the owner
// confirmed are emitted: no street address (ZIP is missing and the address is
// not confirmed as customer-facing), no ratings, no review counts, no price
// range, no license numbers.
export function localBusinessJsonLd() {
  const a = business.address;
  const hasAddress = Boolean(a.street || a.city || a.state || a.zip);
  const sameAs = Object.values(business.social).filter(Boolean);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HousePainter",
    "@id": BUSINESS_ID(),
    name: BUSINESS_NAME,
    ...(business.legalName && { legalName: business.legalName }),
    description: HOME_DESCRIPTION,
    telephone: BUSINESS_PHONE,
    image: absolute("/og-image.jpg"),
    logo: absolute("/images/brand/painting-pa-logo.png"),
    ...(SITE_URL && { url: `${SITE_URL}/` }),
    ...(business.email && { email: business.email }),
    ...(business.foundedYear && { foundingDate: business.foundedYear }),
    ...(business.owner && {
      founder: { "@type": "Person", name: business.owner },
    }),
    ...(hasAddress && {
      address: {
        "@type": "PostalAddress",
        ...(a.street && { streetAddress: a.street }),
        ...(a.city && { addressLocality: a.city }),
        ...(a.state && { addressRegion: a.state }),
        ...(a.zip && { postalCode: a.zip }),
        addressCountry: "US",
      },
    }),
    ...(business.serviceAreas.length > 0 && {
      areaServed: business.serviceAreas.map((name) => ({
        "@type": name.toLowerCase().includes("county") ? "AdministrativeArea" : "City",
        name,
      })),
    }),
    ...(business.schemaHours.length > 0 && {
      openingHoursSpecification: business.schemaHours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
    }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Painting services",
      itemListElement: SERVICE_LIST.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.shortDescription },
      })),
    },
    ...(sameAs.length > 0 && { sameAs }),
  };
  return JSON.stringify(data);
}

// Service structured data for a dedicated service page. Links back to the
// business entity by @id and repeats only verified information.
export function serviceJsonLd(service: ServiceConfig) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    ...(SITE_URL && { url: `${SITE_URL}${service.path}` }),
    provider: { "@id": BUSINESS_ID() },
    areaServed: business.serviceAreas.map((name) => ({
      "@type": name.toLowerCase().includes("county") ? "AdministrativeArea" : "City",
      name,
    })),
  });
}

// Breadcrumb trail. Paths are site-relative; URLs are absolute when the
// production domain is configured.
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  });
}

// Service-area structured data: the existing business entity provides a
// painting service in the named area. No new business entities or physical
// locations are created.
export function areaServiceJsonLd(area: AreaConfig) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Painting services in ${area.name}, PA`,
    serviceType: "Painting",
    description: area.metaDescription,
    ...(SITE_URL && { url: `${SITE_URL}${area.path}` }),
    provider: { "@id": BUSINESS_ID() },
    areaServed: {
      "@type": area.type === "county" ? "AdministrativeArea" : "City",
      name: `${area.name}, PA`,
    },
  });
}
