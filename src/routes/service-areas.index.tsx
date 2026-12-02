import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/painting/site-layout";
import { AreasDirectory } from "@/components/painting/areas-directory";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/service-areas/")({
  head: () =>
    pageHead({
      title: "Painting Service Areas in Pittsburgh & Allegheny County | Painting P.A.",
      description:
        "Painting P.A. provides residential and commercial painting in Pittsburgh and throughout Allegheny County, PA. See our service areas and request a free estimate.",
      path: "/service-areas",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Service Areas", path: "/service-areas" },
      ]),
    }),
  component: () => (
    <SiteLayout>
      <AreasDirectory />
    </SiteLayout>
  ),
});
