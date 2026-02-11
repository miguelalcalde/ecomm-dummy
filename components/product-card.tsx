"use client"

import Link from "next/link"
import { ProductImage } from "./product-image"
import { useCartStore } from "@/lib/store/cart-store"
import type { Product } from "@/lib/types/product"
import { PriceDisplay } from "./price-display"
import { RatingStars } from "./rating-stars"
import { truncateText } from "@/lib/utils"
import { useSearchParams } from "next/navigation"

interface ProductCardProps {
  product: Product
}

let cardRenderCount = 0

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const searchParams = useSearchParams()
  cardRenderCount++
  console.log(`[v0] ProductCard render #${cardRenderCount} for "${product.title}" | searchParams: "${searchParams.toString()}"`)
  return (
    <div className="group flex flex-col overflow-hidden">
      <Link
        prefetch
        href={`/products/${product.id}${
          searchParams.get("category")
            ? `?category=${searchParams.get("category")}`
            : ""
        }`}
        className="relative aspect-square w-full overflow-hidden"
      >
        <ProductImage
          src={product.thumbnail}
          alt={product.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link prefetch href={`/products/${product.id}`}>
          <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-primary">
            {product.title}
          </h3>
        </Link>
        <p className="mb-3 flex-1 text-sm text-secondary">
          {truncateText(product.description, 100)}
        </p>
        <div className="mb-3">
          <RatingStars rating={product.rating} />
        </div>
        <div className="mb-4">
          <PriceDisplay
            price={product.price}
            discountPercentage={product.discountPercentage}
          />
        </div>
        <button
          onClick={() => addItem(product)}
          disabled={product.stock === 0}
          className="w-full bg-button-primary px-4 py-2 text-button-primary-text transition-colors hover:bg-button-hover disabled:cursor-not-allowed disabled:bg-subtle disabled:text-muted"
        >
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  )
}
