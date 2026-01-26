import { NextRequest } from "next/server"
import type { Product } from "@/lib/types/product"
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
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  // Validate ID
  const productId = parseInt(id, 10)
  if (isNaN(productId) || productId < 1) {
    return badRequestResponse("Invalid product ID")
  }

  try {
    const response = await fetch(`${BASE_URL}/${productId}`)

    if (response.status === 404) {
      return notFoundResponse("Product")
    }

    if (!response.ok) {
      throw new Error("Failed to fetch product from upstream API")
    }

    const product: Product = await response.json()

    return successResponse(
      product,
      undefined,
      getCacheHeaders(CACHE_PRESETS.singleProduct(productId))
    )
  } catch (error) {
    console.error(`Error fetching product ${productId}:`, error)
    return errorResponse("Failed to fetch product")
  }
}
