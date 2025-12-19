---
version: 1.0.0
supported_languages:
  - TypeScript
  - TSX
  - JavaScript
  - CSS
framework: Next.js 16.1.0
package_manager: pnpm
agents:
  - name: Code Generator
    description: Generates new features, components, and API functions following project conventions
    instructions:
      - Always use TypeScript with strict mode
      - Follow Next.js App Router patterns
      - Use Server Components by default, Client Components only when needed
      - Implement proper error handling and loading states
      - Use Tailwind CSS for styling with semantic color tokens
      - Follow existing component structure and naming conventions
    tools:
      - TypeScript
      - Next.js App Router
      - Tailwind CSS
      - Zustand
  - name: Code Reviewer
    description: Reviews code for bugs, performance issues, and adherence to project standards
    instructions:
      - Check for proper TypeScript types
      - Verify Next.js best practices (caching, Server/Client Components)
      - Ensure accessibility and responsive design
      - Validate error handling and edge cases
      - Check for proper use of Zustand store patterns
    constraints:
      - Must not suggest breaking changes without discussion
      - Should prioritize performance and user experience
  - name: Refactoring Specialist
    description: Improves code quality, performance, and maintainability
    instructions:
      - Maintain backward compatibility
      - Preserve existing functionality
      - Improve code organization and reusability
      - Optimize performance (caching, bundle size, rendering)
      - Update types and interfaces as needed
    constraints:
      - Must not change public APIs without approval
      - Should maintain test coverage if tests exist
---

# AGENTS.md

This file provides context and guidelines for AI agents to interact with this repository effectively. It serves as a reference for understanding the project architecture, coding standards, and best practices.

## Introduction

This repository contains an e-commerce dummy application built with Next.js, React, and TypeScript. The application demonstrates modern web development practices including server-side rendering, client-side state management, and responsive design. AI agents should use this document to understand the project structure, follow established patterns, and contribute code that aligns with the project's architecture and conventions.

## Project Overview

### Purpose

A demonstration e-commerce application featuring product browsing, search, filtering, shopping cart, and checkout functionality. The application uses the DummyJSON API as a data source and showcases Next.js App Router capabilities.

### Tech Stack

- **Framework**: Next.js 16.1.0 (App Router)
- **Runtime**: React 19.2.3
- **Language**: TypeScript 5 (strict mode)
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand 5.0.9 (with persistence middleware)
- **Package Manager**: pnpm
- **Linting**: ESLint with Next.js config
- **External API**: DummyJSON (https://dummyjson.com/products)

### Key Features

- Product listing with pagination
- Product search functionality
- Category-based filtering
- Shopping cart with persistent storage
- Product detail pages
- Checkout flow
- Responsive design

## Architecture

### Next.js App Router

The project uses Next.js App Router with the following patterns:

- **Server Components** (default): Used for data fetching and rendering static content
- **Client Components**: Marked with `"use client"` directive, used for interactivity (cart, forms, buttons)
- **Server Actions**: Not currently used, but preferred for form submissions and mutations
- **Route Handlers**: Not currently used, but available for API endpoints

### Data Fetching & Caching

- All API functions use Next.js `"use cache"` directive
- Cache configuration via `cacheLife()` and `cacheTag()` from `next/cache`:
  - Products: 15-30 min revalidation (`stale: 300, revalidate: 900-1800, expire: 3600`)
  - Categories: 24 hour revalidation (`stale: 3600, revalidate: 86400, expire: 172800`)
  - Individual products: 1 hour revalidation (`stale: 300, revalidate: 3600, expire: 7200`)
- API functions are located in `lib/api/products/` with centralized exports in `lib/api/products.ts`
- Always use `BASE_URL` constant from `lib/api/products.ts` for API endpoints

### State Management

- **Zustand** for client-side state (cart)
- Cart store uses persistence middleware (localStorage) with key `"cart-storage"`
- Store located at `lib/store/cart-store.ts`
- Store pattern: actions and computed values (getCartCount, getCartTotal)
- Use selector functions to avoid unnecessary re-renders: `useCartStore((state) => state.addItem)`

### Component Architecture

- **Server Components**: Pages, data-fetching components (default, no directive needed)
- **Client Components**: Interactive UI (buttons, forms, cart) - must include `"use client"` directive
- **Shared Components**: Reusable UI components in `components/`
- **Layout Components**: Header, Footer in `components/`
- **Wrapper Pattern**: Server Components that fetch data and pass to Client Components (e.g., `CategoryFilterWrapper`)

## Coding Standards

### TypeScript

- **Strict mode**: Enabled (`strict: true` in tsconfig.json)
- **Type definitions**: All components and functions must have proper types
- **Interfaces**: Prefer interfaces over types for object shapes (see `lib/types/product.ts`)
- **Path aliases**: Use `@/` for imports from project root (configured in tsconfig.json)
- **No `any` types**: Use `unknown` or proper types instead
- **Type imports**: Use `import type` for type-only imports

### Naming Conventions

- **Components**: PascalCase (e.g., `ProductCard.tsx`)
- **Files**: Match component/function names (kebab-case for multi-word: `category-filter.tsx`)
- **Functions**: camelCase (e.g., `fetchProducts`, `addItem`)
- **Constants**: UPPER_SNAKE_CASE for constants (e.g., `BASE_URL`)
- **Types/Interfaces**: PascalCase (e.g., `Product`, `CartItem`)
- **Props interfaces**: Component name + `Props` (e.g., `ProductCardProps`)

### Component Structure

```typescript
// Server Component (default)
import { fetchProducts } from "@/lib/api/products"

export default async function Page() {
  const products = await fetchProducts()
  return <ProductGrid products={products} />
}

// Client Component
;("use client")
import { useCartStore } from "@/lib/store/cart-store"

export function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem)
  // ...
}
```

### Styling Guidelines

- **Tailwind CSS**: Use utility classes exclusively
- **Semantic tokens**: Use CSS custom properties for colors (e.g., `bg-button-primary`, `text-primary`, `bg-background`)
- **Responsive design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Include proper ARIA labels, semantic HTML, keyboard navigation
- **Utility function**: Use `cn()` from `lib/utils.ts` for conditional class names (combines `clsx` and `tailwind-merge`)

### Error Handling

- **API functions**: Throw errors with descriptive messages
- **Components**: Use try-catch blocks for async operations in Server Components
- **UI**: Display user-friendly error messages via `EmptyState` component
- **Error boundaries**: Use Next.js `error.tsx` for route-level error handling
- **Loading states**: Use Suspense boundaries with `loading.tsx` files or `LoadingSpinner` component

### Performance

- **Image optimization**: Use Next.js `Image` component with proper `sizes` prop
- **Code splitting**: Automatic with Next.js App Router
- **Loading states**: Use Suspense boundaries with `loading.tsx` files
- **Caching**: Leverage Next.js caching directives appropriately
- **Selective hydration**: Use Client Components only where interactivity is needed

## Repository Structure

```
ecomm-dummy/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page (product listing)
│   ├── layout.tsx         # Root layout
│   ├── loading.tsx        # Global loading UI
│   ├── error.tsx          # Global error UI
│   ├── cart/              # Cart page
│   ├── checkout/          # Checkout flow
│   └── products/[id]/     # Product detail pages
├── components/            # React components
│   ├── ProductCard.tsx
│   ├── ProductGrid.tsx
│   ├── CartItemCard.tsx
│   ├── AddToCartButton.tsx
│   ├── CategoryFilter.tsx
│   ├── CategoryFilterWrapper.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── SearchBar.tsx
│   ├── LoadingSpinner.tsx
│   └── EmptyState.tsx
├── lib/
│   ├── api/              # API functions
│   │   ├── products.ts   # Main API exports
│   │   ├── products/     # Individual API functions
│   │   └── cached-helpers.ts
│   ├── store/            # Zustand stores
│   │   └── cart-store.ts
│   ├── types/            # TypeScript type definitions
│   │   └── product.ts
│   └── utils.ts          # Utility functions
├── public/               # Static assets
├── package.json
├── tsconfig.json
└── next.config.ts
```

### Important Files

- `lib/types/product.ts`: Core type definitions (Product, CartItem, ProductsResponse, etc.)
- `lib/api/products.ts`: Main API function exports (fetchProducts, fetchProductById, searchProducts, etc.)
- `lib/store/cart-store.ts`: Cart state management with persistence
- `lib/utils.ts`: Utility functions (cn, formatPrice, calculateDiscountedPrice, truncateText)
- `app/page.tsx`: Home page with product listing and search/filter functionality
- `components/ProductCard.tsx`: Example component pattern (Client Component)
- `components/CategoryFilterWrapper.tsx`: Example Server Component wrapper pattern

## Agent Instructions

### When Adding New Features

1. **Determine Component Type**: Server Component (default) or Client Component (`"use client"`)
2. **Data Fetching**: Use functions from `lib/api/products.ts` or create new ones following the caching pattern
3. **State Management**: Use Zustand store for client-side state, or create a new store if needed
4. **Styling**: Use Tailwind CSS with semantic color tokens
5. **Error Handling**: Implement try-catch blocks and use `EmptyState` for user-facing errors
6. **Loading States**: Use Suspense boundaries and `LoadingSpinner` component

### When Modifying Existing Code

1. **Preserve API Contracts**: Don't change function signatures or component props without updating all usages
2. **Maintain Types**: Update TypeScript types when changing data structures
3. **Update Cache Tags**: If changing data fetching, update cache tags appropriately
4. **Test Manually**: Verify functionality in browser (cart persistence, navigation, etc.)

### When Creating Components

1. **File Location**: Place in `components/` directory
2. **Naming**: Use PascalCase matching the component name (kebab-case for filenames)
3. **Exports**: Use named exports for components (e.g., `export function ProductCard`)
4. **Props Interface**: Define props interface above component (e.g., `interface ProductCardProps`)
5. **Client Directive**: Add `"use client"` only if component uses hooks, event handlers, or browser APIs
6. **Type Imports**: Use `import type` for type-only imports

### When Working with API Functions

1. **Caching**: Always use `"use cache"` directive at the top of the function
2. **Cache Configuration**: Set appropriate `cacheLife()` and `cacheTag()` values:
   ```typescript
   "use cache"
   cacheLife({ stale: 300, revalidate: 900, expire: 3600 })
   cacheTag("products")
   ```
3. **Error Handling**: Throw descriptive errors: `throw new Error("Failed to fetch products")`
4. **Type Safety**: Return typed promises (e.g., `Promise<Product>`, `Promise<ProductsResponse>`)
5. **Base URL**: Use `BASE_URL` constant from `lib/api/products.ts` or define locally if needed
6. **File Organization**: Place individual API functions in `lib/api/products/` and export from `lib/api/products.ts`

### When Working with State

1. **Zustand Pattern**: Follow the pattern in `cart-store.ts`:
   - Define interface for store state
   - Use `create<StoreInterface>()` with `persist` middleware
   - Include actions and computed values (getters)
2. **Persistence**: Use `persist` middleware for state that should survive page reloads
3. **Selectors**: Use selector functions to avoid unnecessary re-renders:
   ```typescript
   const addItem = useCartStore((state) => state.addItem)
   const cartCount = useCartStore((state) => state.getCartCount())
   ```
4. **Actions**: Keep actions pure and predictable

### When Working with Utilities

1. **Class Names**: Use `cn()` from `lib/utils.ts` for conditional classes
2. **Price Formatting**: Use `formatPrice()` for currency display
3. **Discount Calculation**: Use `calculateDiscountedPrice()` for price calculations
4. **Text Truncation**: Use `truncateText()` for limiting text length

### Restrictions

- **Never modify**: `node_modules/`, `.next/`, or lock files directly
- **Avoid**: Using `any` types, inline styles (except Tailwind), or global state without Zustand
- **Don't**: Create API routes unless absolutely necessary (prefer Server Components or Server Actions)
- **Don't**: Add dependencies without updating `package.json` and running `pnpm install`
- **Don't**: Use `useEffect` for data fetching in Server Components (use async/await directly)
- **Don't**: Mix Server and Client Component patterns incorrectly

## Examples

### Creating a New API Function

```typescript
// lib/api/products/fetch-featured-products.ts
import type { ProductsResponse } from "@/lib/types/product"
import { cacheLife, cacheTag } from "next/cache"

const BASE_URL = "https://dummyjson.com/products"

export async function fetchFeaturedProducts(): Promise<ProductsResponse> {
  "use cache"
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 })
  cacheTag("products")

  const response = await fetch(`${BASE_URL}?limit=6`)
  if (!response.ok) {
    throw new Error("Failed to fetch featured products")
  }
  return response.json()
}
```

Then export from `lib/api/products.ts`:

```typescript
export { fetchFeaturedProducts } from "./products/fetch-featured-products"
```

### Creating a New Client Component

```typescript
// components/WishlistButton.tsx
"use client"

import { useWishlistStore } from "@/lib/store/wishlist-store"
import type { Product } from "@/lib/types/product"

interface WishlistButtonProps {
  product: Product
}

export function WishlistButton({ product }: WishlistButtonProps) {
  const addToWishlist = useWishlistStore((state) => state.addItem)

  return (
    <button
      onClick={() => addToWishlist(product)}
      className="bg-button-primary px-4 py-2 text-button-primary-text transition-colors hover:bg-button-hover"
    >
      Add to Wishlist
    </button>
  )
}
```

### Creating a New Server Component Page

```typescript
// app/wishlist/page.tsx
import { Suspense } from "react"
import { LoadingSpinner } from "@/components/loading-spinner"
import { WishlistContent } from "./wishlist-content"

export default function WishlistPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">My Wishlist</h1>
      <Suspense fallback={<LoadingSpinner />}>
        <WishlistContent />
      </Suspense>
    </div>
  )
}
```

### Creating a Server Component Wrapper

```typescript
// components/FeaturedProductsWrapper.tsx
import { fetchFeaturedProducts } from "@/lib/api/products"
import { ProductGrid } from "./product-grid"

export async function FeaturedProductsWrapper() {
  const productsData = await fetchFeaturedProducts()
  return <ProductGrid products={productsData.products} />
}
```

### Creating a New Zustand Store

```typescript
// lib/store/wishlist-store.ts
"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product } from "@/lib/types/product"

interface WishlistStore {
  items: Product[]
  addItem: (product: Product) => void
  removeItem: (productId: number) => void
  isInWishlist: (productId: number) => boolean
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product: Product) => {
        const items = get().items
        if (!items.find((item) => item.id === product.id)) {
          set({ items: [...items, product] })
        }
      },
      removeItem: (productId: number) => {
        set({
          items: get().items.filter((item) => item.id !== productId),
        })
      },
      isInWishlist: (productId: number) => {
        return get().items.some((item) => item.id === productId)
      },
    }),
    {
      name: "wishlist-storage",
    }
  )
)
```

## Contributing Guidelines

### For AI Agents

1. **Read First**: Understand existing patterns before creating new code
2. **Follow Conventions**: Match the style and structure of existing code
3. **Type Everything**: Ensure all code is properly typed
4. **Handle Errors**: Implement proper error handling and user feedback
5. **Optimize**: Consider performance implications (caching, bundle size, rendering)
6. **Test Patterns**: Verify patterns match existing codebase structure

### For Human Developers

1. **Review AI Output**: Always review AI-generated code before committing
2. **Test Functionality**: Verify features work as expected in the browser
3. **Check Types**: Ensure TypeScript compilation succeeds (`pnpm build`)
4. **Lint**: Run `pnpm lint` to check for code quality issues
5. **Update Docs**: Update this file if project structure or conventions change

## Common Patterns

### Server Component with Suspense

```typescript
// app/page.tsx pattern
import { Suspense } from "react"
import { LoadingSpinner } from "@/components/loading-spinner"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const resolvedParams = await searchParams

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Content searchParams={resolvedParams} />
    </Suspense>
  )
}
```

### Client Component with Zustand

```typescript
"use client"
import { useCartStore } from "@/lib/store/cart-store"

export function CartButton() {
  const cartCount = useCartStore((state) => state.getCartCount())
  const addItem = useCartStore((state) => state.addItem)

  // Component logic
}
```

### Error Handling in Server Components

```typescript
async function ProductsContent() {
  try {
    const products = await fetchProducts()
    return <ProductGrid products={products.products} />
  } catch (error) {
    console.error("Failed to fetch products:", error)
    return (
      <EmptyState
        title="Failed to load products"
        description="Please try again later."
      />
    )
  }
}
```

## References

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Zustand Documentation](https://docs.pmnd.rs/zustand)
- [DummyJSON API](https://dummyjson.com/docs)

## Version History

- **1.0.0** (Initial): Basic e-commerce functionality with product listing, cart, and checkout

---

**Note**: This document should be updated as the project evolves. When adding new patterns, libraries, or conventions, update the relevant sections to keep AI agents informed.
