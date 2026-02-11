"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter, useSearchParams } from "next/navigation"

let searchBarRenderCount = 0

export function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(searchParams.get("q") || "")
  const hasInteracted = useRef(false)

  searchBarRenderCount++
  console.log(`[v0] SearchBar render #${searchBarRenderCount} | query: "${query}" | hasInteracted: ${hasInteracted.current} | searchParams: "${searchParams.toString()}"`)

  useEffect(() => {
    console.log(`[v0] SearchBar useEffect fired | query: "${query}" | hasInteracted: ${hasInteracted.current}`)
    // Only navigate when the user has actually typed in the input
    if (!hasInteracted.current) return

    const timer = setTimeout(() => {
      const targetUrl = query ? `/?q=${encodeURIComponent(query)}` : "/"
      console.log(`[v0] SearchBar router.push("${targetUrl}")`)
      router.push(targetUrl)
    }, 300)

    return () => clearTimeout(timer)
  }, [query, router])

  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => {
          hasInteracted.current = true
          setQuery(e.target.value)
        }}
        className="w-full  border border-border bg-background px-4 py-2 pl-10 pr-4 text-sm text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-subtle"
      />
      <svg
        className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    </div>
  )
}
