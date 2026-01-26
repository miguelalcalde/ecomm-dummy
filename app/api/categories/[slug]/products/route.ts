import { NextRequest } from "next/server"
import type { ProductsResponse } from "@/lib/types/product"
import {
  successResponse,
  errorResponse,
  notFoundResponse,
  badRequestResponse,
} from "@/lib/api/response"
import { getCacheHeaders, CACHE_PRESETS } from "@/lib/api/cache-config"

const BASE_URL = "https://dummyjson.com/products"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const searchParams = request.nextUrl.searchParams

  // Validate slug
  if (!slug || slug.trim() === "") {
    return badRequestResponse("Category slug is required")
  }

  // Parse pagination parameters
  const limit = parseInt(searchParams.get("limit") || "30", 10)
  const skip = parseInt(searchParams.get("skip") || "0", 10)

  // Validate pagination parameters
  if (isNaN(limit) || limit < 1 || limit > 100) {
    return badRequestResponse("limit must be a number between 1 and 100")
  }

  if (isNaN(skip) || skip < 0) {
    return badRequestResponse("skip must be a non-negative number")
  }

  try {
    const url = new URL(`${BASE_URL}/category/${encodeURIComponent(slug)}`)
    url.searchParams.set("limit", limit.toString())
    url.searchParams.set("skip", skip.toString())

    const response = await fetch(url.toString())

    if (response.status === 404) {
      return notFoundResponse("Category")
    }

    if (!response.ok) {
      throw new Error("Failed to fetch products for category from upstream API")
    }

    const data: ProductsResponse = await response.json()

    return successResponse(
      data.products,
      {
        total: data.total,
        skip: data.skip,
        limit: data.limit,
      },
      getCacheHeaders(CACHE_PRESETS.categoryProducts(slug))
    )
  } catch (error) {
    console.error(`Error fetching products for category ${slug}:`, error)
    return errorResponse("Failed to fetch products for category")
  }
}
