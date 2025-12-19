import type { Product, ProductsResponse } from "@/lib/types/product";

const BASE_URL = "https://dummyjson.com/products";

export async function fetchProducts(
  limit: number = 30,
  skip: number = 0
): Promise<ProductsResponse> {
  const response = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}`);
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  return response.json();
}

export async function fetchProductById(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch product ${id}`);
  }
  return response.json();
}

export async function searchProducts(query: string): Promise<ProductsResponse> {
  const response = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error("Failed to search products");
  }
  return response.json();
}

export async function fetchProductsByCategory(
  category: string
): Promise<ProductsResponse> {
  const response = await fetch(`${BASE_URL}/category/${encodeURIComponent(category)}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch products for category ${category}`);
  }
  return response.json();
}

export async function fetchCategories(): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/categories`);
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  const data = await response.json();
  // DummyJSON returns an array of objects with slug, name, url
  if (Array.isArray(data)) {
    return data.map((item: { slug: string }) => item.slug);
  }
  return [];
}

