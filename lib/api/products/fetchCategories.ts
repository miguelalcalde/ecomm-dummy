"use cache";

const BASE_URL = "https://dummyjson.com/products";

export async function fetchCategories(): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/categories`, {
    next: { revalidate: 86400 }, // 24 hours
  });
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
