import { CategoryButton } from "./CategoryButton";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string | null;
}

export function CategoryFilter({
  categories,
  selectedCategory,
}: CategoryFilterProps) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
        Categories
      </h3>
      <div className="flex flex-wrap gap-2">
        <CategoryButton
          category={null}
          label="All"
          isSelected={!selectedCategory}
        />
        {categories.map((category) => {
          const displayName =
            typeof category === "string"
              ? category.replace(/-/g, " ")
              : String(category);
          return (
            <CategoryButton
              key={category}
              category={category}
              label={displayName}
              isSelected={selectedCategory === category}
            />
          );
        })}
      </div>
    </div>
  );
}
