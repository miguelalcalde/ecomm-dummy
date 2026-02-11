"use client"

import Image from "next/image"
import { useState, useEffect, useRef } from "react"

interface ProductImageProps {
  src: string
  alt: string
  fill?: boolean
  priority?: boolean
  width?: number
  height?: number
  className?: string
  sizes?: string
}

const PLACEHOLDER_SRC = "/placeholder.svg?height=400&width=400"

let globalRenderCount = 0

export function ProductImage({
  src,
  alt,
  fill,
  priority,
  width,
  height,
  className,
  sizes,
}: ProductImageProps) {
  const [imgSrc, setImgSrc] = useState(src)
  const [hasError, setHasError] = useState(false)
  const renderCount = useRef(0)
  const errorCount = useRef(0)
  const effectCount = useRef(0)

  renderCount.current++
  globalRenderCount++

  // Reset state when src prop changes (e.g. navigating between products)
  useEffect(() => {
    effectCount.current++
    console.log(`[v0] ProductImage useEffect fired #${effectCount.current} for "${alt}" | src prop: "${src}" | current imgSrc state: "${imgSrc}" | hasError: ${hasError}`)
    setImgSrc(src)
    setHasError(false)
  }, [src])

  console.log(`[v0] ProductImage render #${renderCount.current} (global #${globalRenderCount}) for "${alt}" | src prop: "${src}" | imgSrc state: "${imgSrc}" | hasError: ${hasError}`)

  const handleError = () => {
    errorCount.current++
    console.log(`[v0] ProductImage onError #${errorCount.current} for "${alt}" | src that failed: "${imgSrc}" | hasError was: ${hasError}`)
    if (!hasError) {
      setHasError(true)
      setImgSrc(PLACEHOLDER_SRC)
      console.log(`[v0] ProductImage switching to placeholder for "${alt}"`)
    } else {
      console.log(`[v0] ProductImage ALREADY errored for "${alt}", NOT switching again`)
    }
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill={fill}
      priority={priority}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      className={className}
      sizes={sizes}
      unoptimized
      onError={handleError}
    />
  )
}
