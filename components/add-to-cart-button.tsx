"use client"

import { useState } from "react"
import { useCartStore } from "@/lib/store/cart-store"
import type { Product } from "@/lib/types/product"

interface AddToCartButtonProps {
  product: Product
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((state) => state.addItem)
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-primary">Quantity:</label>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="flex h-10 w-10 items-center justify-center rounded border border-border hover:bg-subtle"
          >
            -
          </button>
          <span className="w-12 text-center font-medium text-primary">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
            disabled={quantity >= product.stock}
            className="flex h-10 w-10 items-center justify-center rounded border border-border hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-50"
          >
            +
          </button>
        </div>
      </div>
      <button
        onClick={handleAddToCart}
        disabled={product.stock === 0 || added}
        className="w-full  bg-button-primary px-6 py-3 text-button-primary-text transition-colors hover:bg-button-hover disabled:cursor-not-allowed disabled:bg-subtle disabled:text-muted"
      >
        {added
          ? "Added to Cart!"
          : product.stock === 0
          ? "Out of Stock"
          : "Add to Cart"}
      </button>
    </div>
  )
}
