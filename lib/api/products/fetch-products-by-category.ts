"use cache";
import type { ProductsResponse } from "@/lib/types/product";

const BASE_URL = "https://dummyjson.com/products";

export async function fetchProductsByCategory(
  category: string,
): Promise<ProductsResponse> {
  const response = await fetch(
    `${BASE_URL}/category/${encodeURIComponent(category)}`,
    {
      next: { revalidate: 1800 }, // 30 minutes
    },
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch products for category ${category}`);
  }
  return response.json();
}
