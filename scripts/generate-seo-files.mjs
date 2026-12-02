// Runs before `npm run build`. Writes public/robots.txt and public/sitemap.xml.
//
// Indexing is enabled only for a production build with seo.siteUrl set in
// site.config.json. Without a domain, or on a non-production deployment
// (VERCEL_ENV=preview/development), robots.txt disallows everything and no
// sitemap is generated.
import { readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(join(root, "src/config/site.config.json"), "utf8"));
const siteUrl = (config.seo?.siteUrl ?? "").replace(/\/+$/, "");
const robotsPath = join(root, "public/robots.txt");
const sitemapPath = join(root, "public/sitemap.xml");

const vercelEnv = process.env.VERCEL_ENV;
const isProductionDeploy = !vercelEnv || vercelEnv === "production";

if (!siteUrl || !isProductionDeploy) {
  const reason = !siteUrl ? "seo.siteUrl is empty" : `VERCEL_ENV=${vercelEnv}`;
  writeFileSync(
    robotsPath,
    `# Crawling disabled (${reason}). Set seo.siteUrl and deploy to production to enable indexing.\nUser-agent: *\nDisallow: /\n`,
  );
  if (existsSync(sitemapPath)) rmSync(sitemapPath);
  console.log(`[seo] ${reason} — robots.txt disallows all, no sitemap written.`);
  process.exit(0);
}

const SERVICE_PATHS = {
  commercial: "commercial-painting",
  residential: "residential-painting",
  interior: "interior-painting",
  exterior: "exterior-painting",
};
// Service area pages: the directory plus only the areas the owner has
// confirmed (areaPages.published). Unpublished pages return 404 and stay out.
const KNOWN_AREAS = [
  "allegheny-county",
  "mount-lebanon",
  "bethel-park",
  "upper-st-clair",
  "monroeville",
  "sewickley",
];
const publishedAreas = (config.areaPages?.published ?? []).filter((s) => KNOWN_AREAS.includes(s));
const paths = [
  "/",
  ...config.services.enabled.map((k) => `/services/${SERVICE_PATHS[k]}`),
  "/service-areas",
  ...publishedAreas.map((s) => `/service-areas/${s}`),
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(sitemapPath, xml);
writeFileSync(robotsPath, `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`[seo] wrote sitemap.xml (${paths.length} URLs) and robots.txt for ${siteUrl}`);
