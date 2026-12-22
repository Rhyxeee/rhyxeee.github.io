// Retired legacy routes. Each URL stays reachable and shows a short notice (owner-approved
// "Option A: Legacy Compatibility Retirement", 2026-12-19). This file is plain data with no imports
// because astro.config.mjs reads it to keep these URLs out of the sitemap.

/** Slugs of the retired project pages. */
export const retiredProjectSlugs = [
  '360-sales-performance-hub',
  'cleaner',
  'mysql-retail-analytics-project',
  'pima-diabetes-data-audit-and-repair',
  'revops-real-estate-lead-analytics',
  'subnational-economic-resilience',
  'tmdb-data-engineering-master-documentation',
] as const;

/** The 11 retired content URLs. The 404 page is not listed: it is never part of a sitemap. */
export const retiredRoutes: readonly string[] = [
  '/about/',
  '/contact/',
  '/projects/',
  '/proof/',
  ...retiredProjectSlugs.map((slug) => `/projects/${slug}/`),
];
