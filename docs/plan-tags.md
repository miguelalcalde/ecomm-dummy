# Implementation Plan: Vercel CDN with Origin-Set Cache Tags

## Overview

This plan implements a CDN caching layer using Vercel's external rewrites, where cache tags are set by the origin server. This mirrors the Akamai `Edge-Cache-Tag` pattern but with Vercel's simpler setup.

```
┌─────────────┐     ┌─────────────────────┐     ┌─────────────────────────┐
│  End Users  │────▶│  Project 2          │────▶│  Project 1              │
│             │     │  (Vercel CDN)       │     │  (ecomm-dummy origin)   │
└─────────────┘     └─────────────────────┘     └─────────────────────────┘
                              │                           │
                              │                           │
                              ▼                           ▼
                    ┌─────────────────────┐     Sets: Vercel-Cache-Tag
                    │  Invalidation API   │     Sets: Vercel-CDN-Cache-Control
                    └─────────────────────┘
```

---

## Project 1: Origin API (ecomm-dummy)

### Goal

Modify the origin API to return `Vercel-Cache-Tag` and `Vercel-CDN-Cache-Control` headers on all cacheable responses.

### Tasks

#### 1.1 Define Cache Tag Strategy

Design a tagging scheme that enables granular invalidation:

| Endpoint | Cache Tags | Rationale |
|----------|------------|-----------|
| `GET /api/products` | `products`, `product-list` | Invalidate all product listings |
| `GET /api/products/:id` | `products`, `product-{id}` | Invalidate specific product + all products |
| `GET /api/products/search` | `products`, `search` | Invalidate search results |
| `GET /api/categories` | `categories` | Invalidate category list |
| `GET /api/categories/:slug/products` | `categories`, `category-{slug}`, `products` | Invalidate by category |

**Tag hierarchy:**
- `products` — Invalidates ALL product-related responses
- `product-{id}` — Invalidates single product only
- `categories` — Invalidates ALL category-related responses
- `category-{slug}` — Invalidates single category's products
- `search` — Invalidates all search results

#### 1.2 Define Cache TTL Strategy

| Endpoint Type | TTL | Stale-While-Revalidate | Rationale |
|---------------|-----|------------------------|-----------|
| Product list | 1 hour | 24 hours | Moderate freshness, high traffic |
| Single product | 1 hour | 24 hours | Can be invalidated on update |
| Search results | 5 minutes | 1 hour | More dynamic, harder to tag |
| Categories | 24 hours | 7 days | Rarely changes |

#### 1.3 Implement Cache Headers Middleware

Create a middleware or utility that adds cache headers based on the route.

**Example (Express/Node.js):**

```typescript
// middleware/cache-headers.ts
import { Request, Response, NextFunction } from "express"

interface CacheConfig {
  tags: string[]
  maxAge: number
  staleWhileRevalidate: number
}

function getCacheConfig(req: Request): CacheConfig | null {
  const path = req.path

  // Single product: /api/products/123
  const productMatch = path.match(/^\/api\/products\/(\d+)$/)
  if (productMatch) {
    return {
      tags: ["products", `product-${productMatch[1]}`],
      maxAge: 3600, // 1 hour
      staleWhileRevalidate: 86400, // 24 hours
    }
  }

  // Product list: /api/products
  if (path === "/api/products") {
    return {
      tags: ["products", "product-list"],
      maxAge: 3600,
      staleWhileRevalidate: 86400,
    }
  }

  // Product search: /api/products/search
  if (path === "/api/products/search") {
    return {
      tags: ["products", "search"],
      maxAge: 300, // 5 minutes
      staleWhileRevalidate: 3600,
    }
  }

  // Categories list: /api/categories
  if (path === "/api/categories") {
    return {
      tags: ["categories"],
      maxAge: 86400, // 24 hours
      staleWhileRevalidate: 604800, // 7 days
    }
  }

  // Category products: /api/categories/:slug/products
  const categoryMatch = path.match(/^\/api\/categories\/([^/]+)\/products$/)
  if (categoryMatch) {
    return {
      tags: ["categories", `category-${categoryMatch[1]}`, "products"],
      maxAge: 3600,
      staleWhileRevalidate: 86400,
    }
  }

  return null // Don't cache
}

export function cacheHeadersMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const config = getCacheConfig(req)

  if (config) {
    // Set cache tags for Vercel CDN
    res.setHeader("Vercel-Cache-Tag", config.tags.join(", "))

    // Set cache control for Vercel CDN (not browser)
    res.setHeader(
      "Vercel-CDN-Cache-Control",
      `public, s-maxage=${config.maxAge}, stale-while-revalidate=${config.staleWhileRevalidate}`
    )

    // Prevent browser caching (optional, but recommended)
    res.setHeader("Cache-Control", "public, max-age=0, must-revalidate")
  }

  next()
}
```

**Example (Next.js API Route):**

```typescript
// app/api/products/[id]/route.ts
import { NextResponse } from "next/server"

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const product = await fetchProduct(params.id)

  return NextResponse.json(product, {
    headers: {
      "Vercel-Cache-Tag": `products, product-${params.id}`,
      "Vercel-CDN-Cache-Control":
        "public, s-maxage=3600, stale-while-revalidate=86400",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  })
}
```

#### 1.4 Add Invalidation Endpoint (Optional)

Create an internal endpoint to trigger cache invalidation when data changes:

```typescript
// app/api/internal/invalidate/route.ts
import { invalidateByTag } from "@vercel/functions"

export async function POST(request: Request) {
  const { tags, secret } = await request.json()

  // Verify secret to prevent unauthorized invalidation
  if (secret !== process.env.INVALIDATION_SECRET) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Invalidate each tag
  for (const tag of tags) {
    await invalidateByTag(tag)
  }

  return Response.json({ success: true, invalidated: tags })
}
```

#### 1.5 Integrate with Data Updates

When products are updated (via admin panel, CMS webhook, etc.), trigger invalidation:

```typescript
// services/product-service.ts
async function updateProduct(id: string, data: ProductData) {
  // Update in database
  await db.products.update(id, data)

  // Invalidate cache
  await fetch(`${process.env.CDN_URL}/api/internal/invalidate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: process.env.INVALIDATION_SECRET,
      tags: [`product-${id}`, "products"],
    }),
  })
}
```

#### 1.6 Deploy and Verify

- Deploy origin with new headers
- Verify headers are returned using `curl -I`
- Test with various endpoints

---

## Project 2: Vercel CDN (Standalone)

### Goal

Create a minimal Vercel project that proxies requests to the origin and caches responses based on origin-provided headers.

### Tasks

#### 2.1 Initialize Project

```bash
mkdir ecomm-cdn
cd ecomm-cdn
npm init -y
```

#### 2.2 Create `vercel.json`

```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://ecomm-dummy.vercel.zone/api/:path*"
    }
  ],
  "headers": [
    {
      "source": "/api/:path*",
      "headers": [
        {
          "key": "x-vercel-enable-rewrite-caching",
          "value": "1"
        }
      ]
    }
  ]
}
```

**What this does:**

- `rewrites` — Forwards all `/api/*` requests to the origin
- `x-vercel-enable-rewrite-caching: 1` — Tells Vercel to respect the origin's cache headers (`Vercel-CDN-Cache-Control`, `Vercel-Cache-Tag`)

#### 2.3 Create Placeholder Files

Vercel requires at least one file to deploy. Create a minimal setup:

```bash
echo '{}' > package.json
mkdir public
echo 'CDN Proxy' > public/index.html
```

Or create an `api/health.js` for health checks:

```javascript
// api/health.js
export default function handler(req, res) {
  res.json({ status: "ok", timestamp: new Date().toISOString() })
}
```

#### 2.4 Deploy to Vercel

```bash
# Install Vercel CLI if not already installed
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

#### 2.5 Configure Custom Domain (Optional)

If you want a custom domain like `api.yourdomain.com`:

```bash
vercel domains add api.yourdomain.com
```

Or configure in Vercel Dashboard → Project → Settings → Domains.

#### 2.6 Set Up Invalidation Access

To invalidate cache programmatically, you need:

1. **Vercel API Token** — Create at https://vercel.com/account/tokens
2. **Project ID** — Found in Project Settings

Store these securely and use them in your invalidation calls.

---

## Invalidation Reference

### Via REST API

```bash
# Invalidate specific tags
curl -X POST "https://api.vercel.com/v1/edge-cache/invalidate-by-tags?projectIdOrName=ecomm-cdn&teamId=YOUR_TEAM_ID" \
  -H "Authorization: Bearer YOUR_VERCEL_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tags": ["product-123"]}'
```

### Via Vercel CLI

```bash
# Invalidate by tag
vercel cache invalidate --tag product-123

# Invalidate multiple tags
vercel cache invalidate --tag products --tag categories
```

### Via `@vercel/functions` (from origin)

```typescript
import { invalidateByTag } from "@vercel/functions"

// Invalidate a single tag
await invalidateByTag("product-123")

// Invalidate multiple tags
await Promise.all([
  invalidateByTag("product-123"),
  invalidateByTag("products"),
])
```

---

## Implementation Checklist

### Project 1: Origin (ecomm-dummy)

- [ ] Define cache tag naming convention
- [ ] Define TTL strategy per endpoint
- [ ] Implement cache headers middleware
- [ ] Add `Vercel-Cache-Tag` header to all API responses
- [ ] Add `Vercel-CDN-Cache-Control` header to all API responses
- [ ] Test headers locally with `curl -I`
- [ ] Deploy to production
- [ ] Verify headers in production

### Project 2: CDN (standalone)

- [ ] Create new directory for CDN project
- [ ] Create `vercel.json` with rewrites and caching enabled
- [ ] Create placeholder files for deployment
- [ ] Deploy to Vercel
- [ ] Verify caching is working (see testing.md)
- [ ] Configure custom domain (if needed)
- [ ] Set up API token for invalidation

### Integration

- [ ] Test end-to-end caching
- [ ] Test invalidation flow
- [ ] Set up monitoring/alerting
- [ ] Document invalidation triggers for team

---

## Architecture Diagram

```
                                    ┌─────────────────────────────────┐
                                    │         Vercel Edge             │
                                    │      (Global CDN Cache)         │
                                    └─────────────────────────────────┘
                                                   │
                                                   │ Caches responses with
                                                   │ Vercel-Cache-Tag headers
                                                   │
┌──────────────┐    Request    ┌─────────────────────────────────┐    Cache MISS    ┌─────────────────────────────────┐
│              │──────────────▶│         Project 2                │─────────────────▶│         Project 1               │
│   End User   │               │     (ecomm-cdn on Vercel)        │                  │   (ecomm-dummy origin API)      │
│              │◀──────────────│                                  │◀─────────────────│                                 │
└──────────────┘   Response    │  vercel.json:                    │   Response +     │  Returns:                       │
                   (cached)    │  - rewrites to origin            │   Cache Headers  │  - Vercel-Cache-Tag             │
                               │  - x-vercel-enable-rewrite-      │                  │  - Vercel-CDN-Cache-Control     │
                               │    caching: 1                    │                  │                                 │
                               └─────────────────────────────────┘                  └─────────────────────────────────┘
                                                   │
                                                   │
                               ┌───────────────────┴───────────────────┐
                               │                                       │
                               ▼                                       ▼
                    ┌─────────────────────┐              ┌─────────────────────┐
                    │   Vercel REST API   │              │    Vercel CLI       │
                    │  /invalidate-by-tag │              │  vercel cache       │
                    └─────────────────────┘              │  invalidate --tag   │
                                                         └─────────────────────┘
```

---

## Migration Notes (from Akamai)

| Akamai Concept | Vercel Equivalent |
|----------------|-------------------|
| `Edge-Cache-Tag` header | `Vercel-Cache-Tag` header |
| `Cache-Control: max-age=X` | `Vercel-CDN-Cache-Control: s-maxage=X` |
| Property Manager rules | `vercel.json` rewrites + headers |
| Fast Purge API `/invalidate/tag` | REST API `/invalidate-by-tags` |
| Fast Purge API `/delete/tag` | REST API `/dangerously-delete-by-tags` |
| Control Center | Vercel Dashboard |
| Akamai CLI `purge invalidate` | Vercel CLI `cache invalidate` |

**Key difference:** Vercel's "invalidate" is equivalent to Akamai's "invalidate" (stale-while-revalidate). Vercel's "dangerously-delete" is equivalent to Akamai's "delete" (hard purge).
