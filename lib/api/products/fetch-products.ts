"use cache";
import type { ProductsResponse } from "@/lib/types/product";

const BASE_URL = "https://dummyjson.com/products";

export async function fetchProducts(
  limit: number = 30,
  skip: number = 0,
): Promise<ProductsResponse> {
  const response = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}`, {
    next: { revalidate: 900 }, // 15 minutes
  });
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  return response.json();
}
