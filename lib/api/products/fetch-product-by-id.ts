"use cache";
import type { Product } from "@/lib/types/product";

const BASE_URL = "https://dummyjson.com/products";

export async function fetchProductById(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    next: { revalidate: 3600 }, // 1 hour
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch product ${id}`);
  }
  return response.json();
}
