import { Suspense } from "react";
import {
  fetchProducts,
  searchProducts,
  fetchProductsByCategory,
} from "@/lib/api/products";
import { ProductGrid } from "@/components/ProductGrid";
import { CategoryFilterWrapper } from "@/components/CategoryFilterWrapper";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";

interface HomeProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

async function ProductsContent({
  searchParams,
}: {
  searchParams: { q?: string; category?: string };
}) {
  let productsData;

  try {
    if (searchParams.q) {
      productsData = await searchProducts(searchParams.q);
    } else if (searchParams.category) {
      productsData = await fetchProductsByCategory(searchParams.category);
    } else {
      productsData = await fetchProducts(30, 0);
    }
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return (
      <EmptyState
        title="Failed to load products"
        description="Please try again later."
      />
    );
  }

  if (productsData.products.length === 0) {
    return (
      <EmptyState
        title="No products found"
        description={
          searchParams.q
            ? `No products match "${searchParams.q}"`
            : "Try adjusting your filters"
        }
      />
    );
  }

  return (
    <>
      <CategoryFilterWrapper selectedCategory={searchParams.category ?? null} />
      <ProductGrid products={productsData.products} />
    </>
  );
}

export default async function Home({ searchParams }: HomeProps) {
  const resolvedSearchParams = await searchParams;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
        Products
      </h1>
      <Suspense
        fallback={
          <div className="flex justify-center py-12">
            <LoadingSpinner />
          </div>
        }
      >
        <ProductsContent searchParams={resolvedSearchParams} />
      </Suspense>
    </div>
  );
}
