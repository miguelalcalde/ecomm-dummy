"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { fetchCategories } from "@/lib/api/products"
import { LoadingSpinner } from "./LoadingSpinner"

export function CategoryFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const selectedCategory = searchParams.get("category")

  useEffect(() => {
    async function loadCategories() {
      try {
        const cats = await fetchCategories()
        setCategories(cats)
      } catch (error) {
        console.error("Failed to load categories:", error)
      } finally {
        setLoading(false)
      }
    }
    loadCategories()
  }, [])

  const handleCategoryChange = (category: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    if (category) {
      params.set("category", category)
    } else {
      params.delete("category")
    }
    router.push(`/?${params.toString()}`)
  }

  if (loading) {
    return (
      <div className="mb-6">
        <LoadingSpinner />
      </div>
    )
  }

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
              : String(category)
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
          )
        })}
      </div>
    </div>
  )
}
