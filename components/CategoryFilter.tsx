"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface CategoryFilterProps {
  categories: string[];
}

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category");

  const handleCategoryChange = (category: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }
    router.push(`/?${params.toString()}`);
  };

  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
        Categories
      </h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleCategoryChange(null)}
          className={`rounded-lg px-4 py-2 text-sm transition-colors ${
            !selectedCategory
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          }`}
        >
          All
        </button>
        {categories.map((category) => {
          const displayName =
            typeof category === "string"
              ? category.replace(/-/g, " ")
              : String(category);
          return (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`rounded-lg px-4 py-2 text-sm capitalize transition-colors ${
                selectedCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              {displayName}
            </button>
          );
        })}
      </div>
    </div>
  );
}
