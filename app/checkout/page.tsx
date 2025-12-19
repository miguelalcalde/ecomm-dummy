"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/lib/store/cart-store"
import { CartItemCard } from "@/components/cart-item-card"
import { formatPrice } from "@/lib/utils"

export default function CheckoutPage() {
  const router = useRouter()
  const items = useCartStore((state) => state.items)
  const getCartTotal = useCartStore((state) => state.getCartTotal)
  const getCartCount = useCartStore((state) => state.getCartCount)
  const clearCart = useCartStore((state) => state.clearCart)

  useEffect(() => {
    if (items.length === 0) {
      router.push("/cart")
    }
  }, [items.length, router])

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    paymentMethod: "card",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const total = getCartTotal()
  const itemCount = getCartCount()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    if (!formData.phone.trim()) newErrors.phone = "Phone is required"
    if (!formData.address.trim()) newErrors.address = "Address is required"
    if (!formData.city.trim()) newErrors.city = "City is required"
    if (!formData.zipCode.trim()) newErrors.zipCode = "Zip code is required"

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    clearCart()
    router.push("/checkout/success")
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center">
          <p className="text-secondary">Redirecting...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold text-primary">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className=" border border-border bg-surface p-6">
              <h2 className="mb-4 text-xl font-semibold text-primary">
                Shipping Information
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-primary"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full  border border-border bg-background px-4 py-2 text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-subtle"
                    required
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-error">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-primary"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full  border border-border bg-background px-4 py-2 text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-subtle"
                    required
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-error">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-primary"
                  >
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full  border border-border bg-background px-4 py-2 text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-subtle"
                    required
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-error">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="city"
                    className="mb-2 block text-sm font-medium text-primary"
                  >
                    City *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full  border border-border bg-background px-4 py-2 text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-subtle"
                    required
                  />
                  {errors.city && (
                    <p className="mt-1 text-sm text-error">{errors.city}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="address"
                    className="mb-2 block text-sm font-medium text-primary"
                  >
                    Address *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full  border border-border bg-background px-4 py-2 text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-subtle"
                    required
                  />
                  {errors.address && (
                    <p className="mt-1 text-sm text-error">{errors.address}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="zipCode"
                    className="mb-2 block text-sm font-medium text-primary"
                  >
                    Zip Code *
                  </label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    className="w-full  border border-border bg-background px-4 py-2 text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-subtle"
                    required
                  />
                  {errors.zipCode && (
                    <p className="mt-1 text-sm text-error">{errors.zipCode}</p>
                  )}
                </div>
              </div>
            </div>

            <div className=" border border-border bg-surface p-6">
              <h2 className="mb-4 text-xl font-semibold text-primary">
                Payment Method
              </h2>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                className="w-full  border border-border bg-background px-4 py-2 text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-subtle"
              >
                <option value="card">Credit/Debit Card</option>
                <option value="paypal">PayPal</option>
                <option value="bank">Bank Transfer</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full  bg-button-primary px-6 py-3 text-button-primary-text transition-colors hover:bg-button-hover"
            >
              Place Order
            </button>
          </form>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24  border border-border bg-surface p-6">
            <h2 className="mb-4 text-xl font-semibold text-primary">
              Order Summary
            </h2>
            <div className="mb-4 space-y-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-sm text-secondary"
                >
                  <span>
                    {item.title} x{item.quantity}
                  </span>
                  <span>
                    {formatPrice(
                      item.price *
                        (1 - item.discountPercentage / 100) *
                        item.quantity
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div className="mb-4 border-t border-border pt-4">
              <div className="flex justify-between text-sm text-secondary">
                <span>Items ({itemCount})</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-sm text-secondary">
                <span>Shipping</span>
                <span className="text-success">Free</span>
              </div>
            </div>
            <div className="border-t border-border pt-4">
              <div className="flex justify-between text-lg font-bold text-primary">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
