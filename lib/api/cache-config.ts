/**
 * Cache configuration for Vercel CDN
 *
 * This module provides cache tag and TTL configuration for API responses.
 * Headers are designed to work with Vercel's CDN caching via external rewrites.
 *
 * @see docs/plan-tags.md for the full caching strategy
 */

export interface CacheConfig {
  tags: string[]
  maxAge: number
  staleWhileRevalidate: number
}

/**
 * Cache presets following the TTL strategy from plan-tags.md
 */
export const CACHE_PRESETS = {
  /**
   * Product list endpoint
   * Tags: products, product-list
   * TTL: 1 hour, SWR: 24 hours
   */
  productList: {
    tags: ["products", "product-list"],
    maxAge: 3600,
    staleWhileRevalidate: 86400,
  } as CacheConfig,

  /**
   * Single product endpoint
   * Tags: products, product-{id}
   * TTL: 1 hour, SWR: 24 hours
   */
  singleProduct: (id: string | number): CacheConfig => ({
    tags: ["products", `product-${id}`],
    maxAge: 3600,
    staleWhileRevalidate: 86400,
  }),

  /**
   * Search results endpoint
   * Tags: products, search
   * TTL: 5 minutes, SWR: 1 hour
   */
  search: {
    tags: ["products", "search"],
    maxAge: 300,
    staleWhileRevalidate: 3600,
  } as CacheConfig,

  /**
   * Categories list endpoint
   * Tags: categories
   * TTL: 24 hours, SWR: 7 days
   */
  categories: {
    tags: ["categories"],
    maxAge: 86400,
    staleWhileRevalidate: 604800,
  } as CacheConfig,

  /**
   * Category products endpoint
   * Tags: categories, category-{slug}, products
   * TTL: 1 hour, SWR: 24 hours
   */
  categoryProducts: (slug: string): CacheConfig => ({
    tags: ["categories", `category-${slug}`, "products"],
    maxAge: 3600,
    staleWhileRevalidate: 86400,
  }),
}

/**
 * Generates cache headers for Vercel CDN
 *
 * Returns headers object with:
 * - Vercel-Cache-Tag: Comma-separated list of cache tags for invalidation
 * - Vercel-CDN-Cache-Control: Cache directive for Vercel's CDN layer
 * - Cache-Control: Browser cache control (prevents browser caching)
 *
 * @param config - Cache configuration with tags and TTL values
 * @returns Headers object ready to pass to NextResponse
 */
export function getCacheHeaders(config: CacheConfig): HeadersInit {
  return {
    "Vercel-Cache-Tag": config.tags.join(", "),
    "Vercel-CDN-Cache-Control": `public, s-maxage=${config.maxAge}, stale-while-revalidate=${config.staleWhileRevalidate}`,
    "Cache-Control": "public, max-age=0, must-revalidate",
  }
}
