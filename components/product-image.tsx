"use client"

import Image from "next/image"
import { useState, useEffect } from "react"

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

  // Reset state when src prop changes (e.g. navigating between products)
  useEffect(() => {
    setImgSrc(src)
    setHasError(false)
  }, [src])

  console.log("[v0] ProductImage rendering:", { src, imgSrc, hasError })

  const handleError = () => {
    console.log("[v0] Image failed to load:", src)
    if (!hasError) {
      setHasError(true)
      setImgSrc(PLACEHOLDER_SRC)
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
