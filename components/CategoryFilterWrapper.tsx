import { fetchCategories } from "@/lib/api/products";
import { CategoryFilter } from "./CategoryFilter";

interface CategoryFilterWrapperProps {
  selectedCategory: string | null;
}

export async function CategoryFilterWrapper({
  selectedCategory,
}: CategoryFilterWrapperProps) {
  const categories = await fetchCategories();
  return (
    <CategoryFilter
      categories={categories}
      selectedCategory={selectedCategory}
    />
  );
}
