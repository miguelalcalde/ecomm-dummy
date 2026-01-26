import { NextResponse } from "next/server"

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  meta?: {
    total: number
    skip: number
    limit: number
  }
}

export function successResponse<T>(
  data: T,
  meta?: { total: number; skip: number; limit: number },
  headers?: HeadersInit
): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      ...(meta && { meta }),
    },
    headers ? { headers } : undefined
  )
}

export function errorResponse(
  message: string,
  status: number = 500
): NextResponse<ApiResponse<never>> {
  return NextResponse.json(
    {
      success: false,
      error: message,
    },
    { status }
  )
}

export function notFoundResponse(
  resource: string = "Resource"
): NextResponse<ApiResponse<never>> {
  return errorResponse(`${resource} not found`, 404)
}

export function badRequestResponse(
  message: string
): NextResponse<ApiResponse<never>> {
  return errorResponse(message, 400)
}
