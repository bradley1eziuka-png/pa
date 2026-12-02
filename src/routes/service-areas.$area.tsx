import { createFileRoute, notFound } from "@tanstack/react-router";

import { SiteLayout } from "@/components/painting/site-layout";
import { AreaPage } from "@/components/painting/area-page";
import { areaServiceJsonLd, breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { getArea, isAreaPublished } from "@/lib/service-areas";

// Unpublished areas (not yet confirmed by the owner) return a 404 in
// production. In local development they render, with noindex, so the copy can
// be reviewed before publishing.
function resolve(slug: string) {
  const area = getArea(slug);
  if (!area) throw notFound();
  const published = isAreaPublished(slug);
  if (!published && !import.meta.env.DEV) throw notFound();
  return { area, published };
}

export const Route = createFileRoute("/service-areas/$area")({
  beforeLoad: ({ params }) => {
    resolve(params.area);
  },
  head: ({ params }) => {
    const { area, published } = resolve(params.area);
    return pageHead({
      title: area.metaTitle,
      description: area.metaDescription,
      path: area.path,
      image: area.heroPhoto.src,
      noindex: !published,
      jsonLd: [
        areaServiceJsonLd(area),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
          { name: area.name, path: area.path },
        ]),
      ],
    });
  },
  component: AreaRoute,
});

function AreaRoute() {
  const { area } = Route.useParams();
  const { area: config } = resolve(area);
  return (
    <SiteLayout>
      <AreaPage area={config} />
    </SiteLayout>
  );
}
