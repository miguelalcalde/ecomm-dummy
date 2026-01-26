import { NextRequest } from "next/server"
import { successResponse, errorResponse } from "@/lib/api/response"
import { headers } from "next/headers"

const BASE_URL = "https://dummyjson.com/products"

interface CategoryItem {
  slug: string
  name: string
  url: string
}

export async function GET() {
  const _headers = await headers()

  try {
    const response = await fetch(`${BASE_URL}/categories`)

    if (!response.ok) {
      throw new Error("Failed to fetch categories from upstream API")
    }

    const data: CategoryItem[] = await response.json()

    // Return both slugs and full category data for flexibility
    const categories = data.map((item) => ({
      slug: item.slug,
      name: item.name,
    }))

    return successResponse(categories)
  } catch (error) {
    console.error("Error fetching categories:", error)
    return errorResponse("Failed to fetch categories")
  }
}
