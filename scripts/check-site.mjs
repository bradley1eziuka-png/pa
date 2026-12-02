// `npm run check` — pre-launch checklist for the Painting P.A. site.
// Flags unresolved launch blockers and any leftover template placeholder text.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(readFileSync(join(root, "src/config/site.config.json"), "utf8"));
const problems = [];
const notes = [];

if (cfg.business.name === "Your Painting Company")
  problems.push("business.name is still the placeholder");
if (cfg.business.phone === "(555) 555-0100")
  problems.push("business.phone is still the placeholder");
if (cfg.form.provider === "formspree" && !cfg.form.formspreeId)
  problems.push("form.provider is formspree but formspreeId is empty");
if (cfg.form.provider === "ghl-webhook" && !cfg.form.webhookUrl)
  problems.push("form.provider is ghl-webhook but webhookUrl is empty");

if (cfg.form.provider === "demo")
  notes.push("LAUNCH BLOCKER: form.provider is 'demo' — estimate requests are NOT delivered");
if (!cfg.seo.siteUrl)
  notes.push("LAUNCH BLOCKER: seo.siteUrl is empty — site is noindex, no canonicals or sitemap");
if (!cfg.business.address.zip)
  notes.push("address has no street/ZIP — street address is intentionally not displayed");
if (!cfg.business.social.google)
  notes.push("no Google Business Profile URL — none is linked (submitted URL was invalid)");
if (cfg.content.testimonials.length === 0)
  notes.push("no testimonials — reviews section is hidden (correct until real reviews exist)");

// Template leftovers that must never ship.
const FORBIDDEN = ["Your Painting Company", "(555) 555", "Illustrative examples"];
function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    if (
      ["node_modules", "dist", ".output", ".vercel", ".tanstack", ".nitro", "scripts"].includes(f)
    )
      continue;
    const p = join(dir, f);
    statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}
for (const file of [...walk(join(root, "src")), ...walk(join(root, "public"))]) {
  if (/\.(png|jpe?g|webp|ico|gen\.ts)$/i.test(file)) continue;
  const text = readFileSync(file, "utf8");
  for (const bad of FORBIDDEN)
    if (text.includes(bad)) problems.push(`${relative(root, file)} contains "${bad}"`);
}

for (const n of notes) console.log(`  note: ${n}`);
if (problems.length) {
  console.log("");
  for (const p of problems) console.log(`  FIX:  ${p}`);
  console.log(`\n${problems.length} issue(s) to fix.`);
  process.exit(1);
}
console.log("\nOK — no blocking code issues (see notes for launch blockers).");
