# E-commerce Demo Application

A modern, full-featured e-commerce demo application built with Next.js 16, showcasing best practices for building production-ready web applications.

## What This Project Showcases

### 🚀 Next.js 16 App Router Features

- **Server Components** - Leverages React Server Components for optimal performance
- **Suspense Boundaries** - Implements loading states with React Suspense
- **Data Fetching** - Server-side data fetching with Next.js caching strategies
- **Route Handling** - Dynamic routes, search params, and navigation

### 🛍️ E-commerce Functionality

- **Product Catalog** - Browse products with pagination support
- **Product Search** - Real-time search with debounced input
- **Category Filtering** - Filter products by category
- **Product Details** - Individual product pages with full information
- **Shopping Cart** - Add, remove, and update item quantities
- **Checkout Flow** - Complete checkout process with form validation
- **Order Confirmation** - Success page after order placement

### 💾 State Management

- **Zustand Store** - Lightweight state management for cart functionality
- **Persistent Storage** - Cart state persists across page refreshes using localStorage

### 🎨 User Experience

- **Loading States** - Spinner components for async operations
- **Empty States** - Helpful messages when no products are found
- **Error Handling** - Graceful error handling and user feedback
- **Responsive Design** - Mobile-first responsive layout with Tailwind CSS

### ⚡ Performance Optimizations

- **Data Caching** - Strategic use of Next.js cache API with `cacheLife` and `cacheTag`
- **Optimized Revalidation** - Different cache strategies for products, categories, and search results
- **Server-Side Rendering** - Fast initial page loads with SSR

### 🛠️ Technical Stack

- **Next.js 16.1.0** - React framework with App Router
- **React 19** - Latest React features
- **TypeScript** - Full type safety throughout the application
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - State management library
- **DummyJSON API** - External API for product data

## Getting Started

First, install dependencies:

```bash
pnpm install
# or
npm install
# or
yarn install
```

Then, run the development server:

```bash
pnpm dev
# or
npm run dev
# or
yarn dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── cart/              # Shopping cart page
│   ├── checkout/          # Checkout flow
│   ├── products/          # Product detail pages
│   └── page.tsx           # Home page with product listing
├── components/            # React components
│   ├── ProductCard.tsx    # Product display card
│   ├── CartItemCard.tsx   # Cart item component
│   ├── SearchBar.tsx      # Product search input
│   └── ...
├── lib/
│   ├── api/              # API helper functions
│   ├── store/            # Zustand store definitions
│   └── types/            # TypeScript type definitions
└── public/               # Static assets
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
