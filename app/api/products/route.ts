import { NextRequest } from "next/server"
import type { ProductsResponse } from "@/lib/types/product"
import {
  successResponse,
  errorResponse,
  badRequestResponse,
} from "@/lib/api/response"
import { getCacheHeaders, CACHE_PRESETS } from "@/lib/api/cache-config"

const BASE_URL = "https://dummyjson.com/products"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams

  // Parse query parameters
  const limit = parseInt(searchParams.get("limit") || "30", 10)
  const skip = parseInt(searchParams.get("skip") || "0", 10)
  const sortBy = searchParams.get("sortBy")
  const order = searchParams.get("order")

  // Validate parameters
  if (isNaN(limit) || limit < 1 || limit > 100) {
    return badRequestResponse("limit must be a number between 1 and 100")
  }

  if (isNaN(skip) || skip < 0) {
    return badRequestResponse("skip must be a non-negative number")
  }

  const validSortFields = ["price", "rating", "title", "id"]
  if (sortBy && !validSortFields.includes(sortBy)) {
    return badRequestResponse(
      `sortBy must be one of: ${validSortFields.join(", ")}`
    )
  }

  const validOrders = ["asc", "desc"]
  if (order && !validOrders.includes(order)) {
    return badRequestResponse(`order must be one of: ${validOrders.join(", ")}`)
  }

  try {
    // Build URL with query parameters
    const url = new URL(BASE_URL)
    url.searchParams.set("limit", limit.toString())
    url.searchParams.set("skip", skip.toString())

    if (sortBy) {
      url.searchParams.set("sortBy", sortBy)
      url.searchParams.set("order", order || "asc")
    }

    const response = await fetch(url.toString())

    if (!response.ok) {
      throw new Error("Failed to fetch products from upstream API")
    }

    const data: ProductsResponse = await response.json()

    return successResponse(
      data.products,
      {
        total: data.total,
        skip: data.skip,
        limit: data.limit,
      },
      getCacheHeaders(CACHE_PRESETS.productList)
    )
  } catch (error) {
    console.error("Error fetching products:", error)
    return errorResponse("Failed to fetch products")
  }
}
