import { fetchProducts } from "@/lib/api/products";
import type { Product } from "@/lib/types/product";
import { cacheLife, cacheTag } from "next/cache";

export async function getRelatedProducts(
  categorySlug: string,
  excludeId: number
): Promise<Product[]> {
  'use cache'
  cacheLife({ stale: 300, revalidate: 1800, expire: 3600 }); // 30 min revalidate
  cacheTag('products');
  
  const allProducts = await fetchProducts(20, 0);
  return allProducts.products
    .filter((p) => p.category === categorySlug && p.id !== excludeId)
    .slice(0, 4);
}

