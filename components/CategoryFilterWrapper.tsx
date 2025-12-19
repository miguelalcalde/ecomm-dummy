import { fetchCategories } from "@/lib/api/products";
import { CategoryFilter } from "./CategoryFilter";

export async function CategoryFilterWrapper() {
  const categories = await fetchCategories();
  return <CategoryFilter categories={categories} />;
}

