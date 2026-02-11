"use client"

import Link from "next/link"
import { ProductImage } from "./product-image"
import { useCartStore } from "@/lib/store/cart-store"
import type { CartItem } from "@/lib/types/product"
import { PriceDisplay } from "./price-display"

interface CartItemCardProps {
  item: CartItem
}

export function CartItemCard({ item }: CartItemCardProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  return (
    <div className="flex gap-4  border border-border bg-surface p-4">
      <Link
        href={`/products/${item.id}`}
        className="relative h-24 w-24 flex-shrink-0 overflow-hidden "
      >
        <ProductImage
          src={item.thumbnail}
          alt={item.title}
          fill
          className="object-cover"
          sizes="96px"
        />
      </Link>
      <div className="flex flex-1 flex-col">
        <Link href={`/products/${item.id}`}>
          <h3 className="mb-1 font-semibold text-primary">{item.title}</h3>
        </Link>
        <PriceDisplay
          price={item.price}
          discountPercentage={item.discountPercentage}
          className="mb-2"
        />
        <div className="mt-auto flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="flex h-8 w-8 items-center justify-center rounded border border-border hover:bg-subtle"
            >
              -
            </button>
            <span className="w-8 text-center text-sm font-medium text-primary">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              disabled={item.quantity >= item.stock}
              className="flex h-8 w-8 items-center justify-center rounded border border-border hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-50"
            >
              +
            </button>
          </div>
          <button
            onClick={() => removeItem(item.id)}
            className="text-sm text-error hover:text-error"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}
