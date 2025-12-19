import type { Product, ProductsResponse } from "@/lib/types/product"
import { cacheLife, cacheTag } from "next/cache"

const BASE_URL = "https://dummyjson.com/products"

export async function fetchProducts(
  limit: number = 30,
  skip: number = 0
): Promise<ProductsResponse> {
  "use cache"
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 }) // 15 min revalidate
  cacheTag("products")

  const response = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}`)
  if (!response.ok) {
    throw new Error("Failed to fetch products")
  }
  return response.json()
}

export async function fetchProductById(id: number): Promise<Product> {
  "use cache"
  cacheLife({ stale: 300, revalidate: 3600, expire: 7200 }) // 1 hour revalidate
  cacheTag("products")

  const response = await fetch(`${BASE_URL}/${id}`)
  if (!response.ok) {
    throw new Error(`Failed to fetch product ${id}`)
  }
  return response.json()
}

export async function searchProducts(query: string): Promise<ProductsResponse> {
  "use cache"
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 }) // 15 min revalidate
  cacheTag("products")

  // fake delay to simulate a slow network
  await new Promise((resolve) => setTimeout(resolve, 3000))

  const response = await fetch(
    `${BASE_URL}/search?q=${encodeURIComponent(query)}`
  )
  if (!response.ok) {
    throw new Error("Failed to search products")
  }
  return response.json()
}

export async function fetchProductsByCategory(
  category: string
): Promise<ProductsResponse> {
  "use cache"
  cacheLife({ stale: 300, revalidate: 1800, expire: 3600 }) // 30 min revalidate
  cacheTag("products")

  const response = await fetch(
    `${BASE_URL}/category/${encodeURIComponent(category)}`
  )
  if (!response.ok) {
    throw new Error(`Failed to fetch products for category ${category}`)
  }
  return response.json()
}

export async function fetchCategories(): Promise<string[]> {
  "use cache"
  cacheLife({ stale: 3600, revalidate: 86400, expire: 172800 }) // 24 hour revalidate
  cacheTag("categories")

  const response = await fetch(`${BASE_URL}/categories`)
  if (!response.ok) {
    throw new Error("Failed to fetch categories")
  }
  const data = await response.json()
  // DummyJSON returns an array of objects with slug, name, url
  if (Array.isArray(data)) {
    return data.map((item: { slug: string }) => item.slug)
  }
  return []
}
