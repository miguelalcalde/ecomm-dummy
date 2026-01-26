# E-commerce Demo Application

A modern, full-featured e-commerce demo application built with **Next.js 16**, **React 19**, and **TypeScript**. This project showcases best practices for building production-ready web applications with the latest React and Next.js features.

## Live Demo

- **Application**: [https://ecomm-dummy.vercel.zone](https://ecomm-dummy.vercel.zone)
- **API Documentation**: [https://ecomm-dummy.vercel.zone/api/docs](https://ecomm-dummy.vercel.zone/api/docs)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [API Reference](#api-reference)
- [Architecture](#architecture)
- [Contributing](#contributing)
- [License](#license)

---

## Features

### E-commerce Functionality

| Feature | Description |
|---------|-------------|
| **Product Catalog** | Browse products with pagination and filtering |
| **Product Search** | Real-time search with debounced input |
| **Category Filtering** | Filter products by category with URL-based state |
| **Product Details** | Individual product pages with full information, images, and pricing |
| **Shopping Cart** | Add, remove, and update item quantities with persistent storage |
| **Checkout Flow** | Complete checkout process with form validation |
| **Order Confirmation** | Success page after order placement |

### Technical Features

| Feature | Description |
|---------|-------------|
| **Server Components** | Leverages React Server Components for optimal performance |
| **Suspense Boundaries** | Implements loading states with React Suspense |
| **Data Caching** | Strategic use of Next.js cache API with `cacheLife` and `cacheTag` |
| **Persistent State** | Cart state persists across page refreshes using localStorage |
| **Responsive Design** | Mobile-first responsive layout with Tailwind CSS |
| **Error Handling** | Graceful error handling with user-friendly feedback |
| **REST API** | Internal API routes with OpenAPI documentation |

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| [Next.js](https://nextjs.org/) | 16.1.0 | React framework with App Router |
| [React](https://react.dev/) | 19.2.3 | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | Utility-first CSS framework |
| [Zustand](https://docs.pmnd.rs/zustand) | 5.0.9 | Lightweight state management |
| [Scalar](https://scalar.com/) | 0.9.14 | API documentation |
| [DummyJSON](https://dummyjson.com/) | - | External API for product data |

---

## Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **pnpm** (recommended), npm, or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/miguelalcalde/ecomm-dummy.git
   cd ecomm-dummy
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Start the development server**

   ```bash
   pnpm dev
   ```

4. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

### Environment Variables (Optional)

Create a `.env.local` file in the root directory:

```bash
# Optional: Override the default API base URL
NEXT_PUBLIC_API_URL=https://dummyjson.com
```

---

## Project Structure

```
ecomm-dummy/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── categories/           # Category endpoints
│   │   ├── docs/                 # API documentation (Scalar)
│   │   └── products/             # Product endpoints
│   ├── cart/                     # Shopping cart page
│   ├── checkout/                 # Checkout flow
│   │   └── success/              # Order confirmation
│   ├── products/                 # Product pages
│   │   └── [id]/                 # Dynamic product detail
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   ├── loading.tsx               # Global loading UI
│   └── error.tsx                 # Global error UI
│
├── components/                   # React components
│   ├── add-to-cart-button.tsx    # Add to cart functionality
│   ├── cart-item-card.tsx        # Cart item display
│   ├── category-filter.tsx       # Category filter UI
│   ├── category-filter-wrapper.tsx # Server wrapper for filter
│   ├── empty-state.tsx           # Empty state component
│   ├── footer.tsx                # Site footer
│   ├── header.tsx                # Site header with cart
│   ├── loading-spinner.tsx       # Loading indicator
│   ├── price-display.tsx         # Price formatting
│   ├── product-card.tsx          # Product card component
│   ├── product-grid.tsx          # Product grid layout
│   ├── rating-stars.tsx          # Star rating display
│   └── search-bar.tsx            # Search input
│
├── lib/                          # Utilities and helpers
│   ├── api/                      # API functions
│   │   ├── products/             # Individual fetch functions
│   │   ├── products.ts           # Main API exports
│   │   └── openapi.ts            # OpenAPI schema
│   ├── store/                    # Zustand stores
│   │   └── cart-store.ts         # Cart state management
│   ├── types/                    # TypeScript definitions
│   │   └── product.ts            # Product types
│   └── utils.ts                  # Utility functions
│
├── docs/                         # Documentation
│   └── API.md                    # API documentation
│
└── public/                       # Static assets
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server on [localhost:3000](http://localhost:3000) |
| `pnpm build` | Build the application for production |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint to check code quality |

---

## API Reference

The application includes a REST API that proxies [DummyJSON](https://dummyjson.com/docs/products) for demo purposes.

### Interactive Documentation

Access the interactive API documentation at:
- **Local**: http://localhost:3000/api/docs
- **Production**: https://ecomm-dummy.vercel.zone/api/docs

### Endpoints Overview

#### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/products` | List all products with pagination |
| `GET` | `/api/products/:id` | Get a single product by ID |
| `GET` | `/api/products/search?q=` | Search products |

#### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/categories` | List all categories |
| `GET` | `/api/categories/:slug/products` | Get products by category |

### Query Parameters

**List Products** (`/api/products`):

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `limit` | number | 30 | Number of products (1-100) |
| `skip` | number | 0 | Offset for pagination |
| `sortBy` | string | - | Sort field: `price`, `rating`, `title`, `id` |
| `order` | string | `asc` | Sort order: `asc`, `desc` |

**Search Products** (`/api/products/search`):

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `q` | string | Yes | Search query |
| `limit` | number | No | Number of results |
| `skip` | number | No | Offset |

### Response Format

All API responses follow this structure:

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "total": 100,
    "skip": 0,
    "limit": 30
  }
}
```

Error responses:

```json
{
  "success": false,
  "error": "Error message"
}
```

### Example Requests

```bash
# Get all products
curl "http://localhost:3000/api/products"

# Get products sorted by price (descending)
curl "http://localhost:3000/api/products?sortBy=price&order=desc&limit=10"

# Search for phones
curl "http://localhost:3000/api/products/search?q=phone"

# Get single product
curl "http://localhost:3000/api/products/1"

# Get all categories
curl "http://localhost:3000/api/categories"

# Get products in smartphones category
curl "http://localhost:3000/api/categories/smartphones/products"
```

---

## Architecture

### Component Architecture

The application follows Next.js App Router patterns:

- **Server Components** (default): Used for data fetching and static content
- **Client Components**: Marked with `"use client"`, used for interactivity
- **Wrapper Pattern**: Server Components fetch data and pass to Client Components

```
┌─────────────────────────────────────────────────────────┐
│                    Server Component                      │
│  ┌─────────────────────────────────────────────────┐   │
│  │              Data Fetching Layer                 │   │
│  │         (fetchProducts, fetchCategories)         │   │
│  └─────────────────────────────────────────────────┘   │
│                          │                              │
│                          ▼                              │
│  ┌─────────────────────────────────────────────────┐   │
│  │              Client Components                   │   │
│  │    (ProductCard, CartItemCard, SearchBar)        │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### State Management

Cart state is managed with Zustand and persisted to localStorage:

```typescript
// Example usage
const addItem = useCartStore((state) => state.addItem)
const cartCount = useCartStore((state) => state.getCartCount())
```

### Data Caching

The application uses Next.js caching strategies:

| Data Type | Stale | Revalidate | Expire |
|-----------|-------|------------|--------|
| Products List | 5 min | 15-30 min | 1 hour |
| Single Product | 5 min | 1 hour | 2 hours |
| Categories | 1 hour | 24 hours | 48 hours |

---

## Key Pages

### Home Page (`/`)

- Product grid with all available products
- Search functionality
- Category filtering
- Pagination support

### Product Detail (`/products/[id]`)

- Full product information
- Image gallery
- Pricing with discount display
- Add to cart functionality
- Product ratings and reviews

### Cart (`/cart`)

- List of cart items
- Quantity adjustment
- Item removal
- Order summary with totals
- Proceed to checkout

### Checkout (`/checkout`)

- Shipping information form
- Payment method selection
- Order review
- Form validation
- Order placement

### Order Success (`/checkout/success`)

- Order confirmation message
- Continue shopping link

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

For detailed contribution guidelines, see [AGENTS.md](./AGENTS.md).

---

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [React Documentation](https://react.dev/) - Learn React
- [Tailwind CSS](https://tailwindcss.com/docs) - Utility-first CSS framework
- [Zustand](https://docs.pmnd.rs/zustand) - State management
- [DummyJSON API](https://dummyjson.com/docs) - Product data source

---

## Deployment

### Deploy on Vercel

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/miguelalcalde/ecomm-dummy)

### Other Platforms

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

The application can be deployed to any platform that supports Node.js.

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with Next.js and React
