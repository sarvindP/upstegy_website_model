/** Indexable static routes for sitemap and internal linking. */
export const indexableRoutes = [
  "/",
  "/about",
  "/industries",
  "/case-studies",
  "/insights",
  "/events-gallery",
  "/services",
  "/prive",
  "/contact",
  "/privacy-policy",
  "/terms",
] as const;

export type IndexableRoute = (typeof indexableRoutes)[number];