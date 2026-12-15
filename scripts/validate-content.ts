/**
 * pnpm validate
 *
 * Validates content/*.json and data/*.json against the zod schemas in src/lib/schema.ts,
 * then runs cross-file checks. Exits with code 1 on any error. Runs before every build.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { z } from "zod";

import { STATIC_ROUTES } from "../src/lib/routes";
import {
  faqsSchema,
  gallerySchema,
  legalSchema,
  locationsSchema,
  menuSchema,
  offersSchema,
  siteSchema,
  statsSchema,
  teamSchema,
  testimonialsSchema,
  trustBadgesSchema,
  type ImageData,
} from "../src/lib/schema";
import { fillTemplate } from "../src/lib/template";

const root = process.cwd();
const errors: string[] = [];
const warnings: string[] = [];

function load<T extends z.ZodType>(file: string, schema: T): z.output<T> | undefined {
  const path = join(root, file);
  if (!existsSync(path)) {
    errors.push(`${file}: file is missing`);
    return undefined;
  }
  let json: unknown;
  try {
    json = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`${file}: invalid JSON: ${(error as Error).message}`);
    return undefined;
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    errors.push(`${file}:\n${z.prettifyError(result.error)}`);
    return undefined;
  }
  return result.data;
}

const site = load("content/site.json", siteSchema);
const legal = load("content/legal.json", legalSchema);
const menu = load("data/menu.json", menuSchema);
const offers = load("data/offers.json", offersSchema);
const locations = load("data/locations.json", locationsSchema);
const trustBadges = load("data/trust-badges.json", trustBadgesSchema);
const team = load("data/team.json", teamSchema);
const testimonials = load("data/testimonials.json", testimonialsSchema);
const faqs = load("data/faqs.json", faqsSchema);
const gallery = load("data/gallery.json", gallerySchema);
const stats = load("data/stats.json", statsSchema);

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
}

function checkImage(file: string, image: ImageData | undefined) {
  if (!image || !image.src.startsWith("/")) return;
  if (!existsSync(join(root, "public", image.src))) {
    errors.push(`${file}: image not found in /public: ${image.src}`);
  }
}

if (site && legal && menu && offers && locations && trustBadges && team && testimonials && faqs && gallery && stats) {
  const live = !site.demoBadge.enabled;

  for (const slug of duplicates(menu.categories.map((c) => c.slug))) {
    errors.push(`data/menu.json: duplicate category slug "${slug}"`);
  }
  for (const slug of duplicates(menu.items.map((i) => i.slug))) {
    errors.push(`data/menu.json: duplicate item slug "${slug}"`);
  }
  const categorySlugs = new Set(menu.categories.map((c) => c.slug));
  for (const item of menu.items) {
    if (!categorySlugs.has(item.category)) {
      errors.push(`data/menu.json: item "${item.slug}" references unknown category "${item.category}"`);
    }
    checkImage(`data/menu.json (${item.slug})`, item.image);
  }

  for (const id of duplicates(offers.map((o) => o.id))) {
    errors.push(`data/offers.json: duplicate offer id "${id}"`);
  }
  for (const offer of offers) {
    checkImage(`data/offers.json (${offer.id})`, offer.image);
  }

  for (const slug of duplicates(locations.map((l) => l.slug))) {
    errors.push(`data/locations.json: duplicate slug "${slug}"`);
  }
  for (const slug of duplicates(legal.pages.map((p) => p.slug))) {
    errors.push(`content/legal.json: duplicate slug "${slug}"`);
  }
  for (const src of duplicates(gallery.map((g) => g.src))) {
    warnings.push(`data/gallery.json: image used twice "${src}"`);
  }
  for (const q of duplicates(faqs.map((f) => f.question))) {
    errors.push(`data/faqs.json: duplicate question "${q}"`);
  }

  // Internal links must point at real pages
  const enabledLegal = legal.pages.filter((p) => site.compliance.legalPages[p.key]);
  const knownRoutes = new Set<string>([
    ...STATIC_ROUTES,
    ...enabledLegal.map((p) => `/legal/${p.slug}`),
  ]);
  const normalize = (href: string) => {
    const path = href.split(/[?#]/)[0] ?? "/";
    return path === "/" ? "/" : path.replace(/\/+$/, "");
  };
  const links = [
    ...site.nav.main.map((l) => ["nav.main", l.href] as const),
    ["nav.cta", site.nav.cta.href] as const,
    ...site.footer.columns.flatMap((c) => c.links.map((l) => [`footer.columns "${c.title}"`, l.href] as const)),
    ["pages.home.hero.primaryCta", site.pages.home.hero.primaryCta.href] as const,
    ...(site.pages.home.hero.secondaryCta
      ? [["pages.home.hero.secondaryCta", site.pages.home.hero.secondaryCta.href] as const]
      : []),
    ["blocks.storyPreview.cta", site.blocks.storyPreview.cta.href] as const,
    ["blocks.cta.primary", site.blocks.cta.primary.href] as const,
    ...(site.blocks.cta.secondary ? [["blocks.cta.secondary", site.blocks.cta.secondary.href] as const] : []),
  ];
  for (const [where, href] of links) {
    if (href.startsWith("/") && !knownRoutes.has(normalize(href))) {
      errors.push(
        `content/site.json ${where}: "${href}" is not a page. Known pages: ${[...knownRoutes].join(", ")}`,
      );
    }
  }

  // Referenced local images must exist in /public
  checkImage("content/site.json business.logo", site.business.logo);
  checkImage("content/site.json pages.home.hero.image", site.pages.home.hero.image);
  checkImage("content/site.json blocks.storyPreview.image", site.blocks.storyPreview.image);
  checkImage("content/site.json pages.story.story.image", site.pages.story.story.image);
  team.forEach((m, i) => checkImage(`data/team.json[${i}]`, m.image));
  gallery.forEach((g, i) => checkImage(`data/gallery.json[${i}]`, g));

  // Legal template placeholders
  const a = site.contact.address;
  const vars: Record<string, string> = {
    url: site.url,
    year: "2026",
    name: site.business.name,
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address: [a.street, a.locality, a.city].filter(Boolean).join(", "),
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": site.compliance.grievanceOfficer?.name ?? site.business.legalName,
    "grievance.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
  };
  for (const page of legal.pages) {
    try {
      fillTemplate(JSON.stringify(page), vars, `content/legal.json (${page.key})`);
    } catch (error) {
      errors.push((error as Error).message);
    }
  }

  if (live) {
    if (site.url.includes("example.com")) errors.push("content/site.json: url is still example.com");
    if (site.contact.email.endsWith("@example.com")) errors.push("content/site.json: email is still @example.com");
    if (site.contact.phone.includes("98765 43210")) errors.push("content/site.json: phone is still the sample number");
    if (site.seo.noindex) warnings.push("content/site.json: seo.noindex is true on a live site");
    if (team.some((m) => m.sample)) errors.push("data/team.json: remove or replace sample: true entries before going live");
    if (testimonials.some((t) => t.sample))
      errors.push("data/testimonials.json: remove or replace sample: true entries before going live");
    if (stats.some((s) => s.sample)) errors.push("data/stats.json: remove or replace sample: true entries before going live");
  }
}

for (const w of warnings) console.warn(`WARN: ${w}`);
if (errors.length > 0) {
  console.error(`\nContent validation failed (${errors.length}):\n`);
  for (const e of errors) console.error(`- ${e}\n`);
  process.exit(1);
}
console.log("Content validation passed.");
