"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useCartStore } from "@/lib/store/cart-store"
import { SearchBar } from "./search-bar"
import { Icons } from "./icons"

let headerRenderCount = 0

export function Header() {
  const cartCount = useCartStore((state) => state.getCartCount())
  headerRenderCount++
  console.log(`[v0] Header render #${headerRenderCount} | cartCount: ${cartCount}`)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background backdrop-blur supports-[backdrop-filter]:bg-background/95">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold text-primary">
          <Icons.vercel className="h-6 w-6 text-primary" />
        </Link>
        <div className="flex flex-1 items-center justify-center px-4">
          <Suspense fallback={<div className="w-full max-w-md" />}>
            <SearchBar />
          </Suspense>
        </div>
        <Link
          href="/cart"
          className="relative flex items-center gap-2  px-4 py-2 hover:bg-subtle"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-6 w-6 text-primary"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
            />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-button-primary text-xs font-bold text-button-primary-text">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  )
}
