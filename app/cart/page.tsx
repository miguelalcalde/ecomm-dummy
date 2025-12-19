"use client"

import Link from "next/link"
import { useCartStore } from "@/lib/store/cart-store"
import { CartItemCard } from "@/components/cart-item-card"
import { EmptyState } from "@/components/empty-state"
import { formatPrice } from "@/lib/utils"

export default function CartPage() {
  const items = useCartStore((state) => state.items)
  const getCartTotal = useCartStore((state) => state.getCartTotal)
  const getCartCount = useCartStore((state) => state.getCartCount)

  const total = getCartTotal()
  const itemCount = getCartCount()

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <EmptyState
          title="Your cart is empty"
          description="Add some products to your cart to get started."
          actionLabel="Continue Shopping"
          actionHref="/"
        />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold text-primary">Shopping Cart</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item) => (
              <CartItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24  border border-border bg-surface p-6">
            <h2 className="mb-4 text-xl font-semibold text-primary">
              Order Summary
            </h2>
            <div className="mb-4 space-y-2">
              <div className="flex justify-between text-sm text-secondary">
                <span>Items ({itemCount})</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-sm text-secondary">
                <span>Shipping</span>
                <span className="text-success">Free</span>
              </div>
            </div>
            <div className="mb-6 border-t border-border pt-4">
              <div className="flex justify-between text-lg font-bold text-primary">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="block w-full  bg-button-primary px-6 py-3 text-center text-button-primary-text transition-colors hover:bg-button-hover"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/"
              className="mt-4 block w-full  border border-border px-6 py-3 text-center text-primary transition-colors hover:bg-subtle"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
