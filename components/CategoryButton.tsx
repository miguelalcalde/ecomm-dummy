"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface CategoryButtonProps {
  category: string | null;
  label: string;
  isSelected: boolean;
}

export function CategoryButton({
  category,
  label,
  isSelected,
}: CategoryButtonProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleClick = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }
    router.push(`/?${params.toString()}`);
  };

  return (
    <button
      onClick={handleClick}
      className={`rounded-lg px-4 py-2 text-sm transition-colors ${
        isSelected
          ? "bg-blue-600 text-white"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
      }`}
    >
      {label}
    </button>
  );
}
