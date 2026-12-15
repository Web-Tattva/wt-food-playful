/**
 * Static (non-dynamic) routes of the site. Used by the sitemap and by `pnpm validate`
 * to check that nav/footer links point at real pages.
 */
export const STATIC_ROUTES = [
  "/",
  "/menu",
  "/offers",
  "/reserve",
  "/story",
  "/gallery",
  "/locations",
  "/contact",
  "/qr-menu",
  "/faq",
] as const;

/**
 * Static export refuses a dynamic route whose generateStaticParams() returns [].
 * When a list is empty we emit this one placeholder slug instead; the page calls
 * notFound() for it and scripts/postbuild.ts deletes the generated folder.
 */
export const EMPTY_STATIC_PARAM = "__empty";

export function slugParams(slugs: string[]): { slug: string }[] {
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: EMPTY_STATIC_PARAM }];
}
