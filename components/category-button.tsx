"use client"

import { useRouter, useSearchParams } from "next/navigation"

interface CategoryButtonProps {
  category: string | null
  label: string
  isSelected: boolean
}

export function CategoryButton({
  category,
  label,
  isSelected,
}: CategoryButtonProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleClick = () => {
    const params = new URLSearchParams(searchParams.toString())
    if (category) {
      params.set("category", category)
    } else {
      params.delete("category")
    }
    router.push(`/?${params.toString()}`)
  }

  return (
    <button
      onClick={handleClick}
      className={` px-4 py-2 text-sm transition-colors ${
        isSelected
          ? "bg-button-primary text-button-primary-text"
          : "bg-surface text-primary hover:bg-subtle"
      }`}
    >
      {label}
    </button>
  )
}
