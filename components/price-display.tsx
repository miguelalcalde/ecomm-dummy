import { formatPrice, calculateDiscountedPrice } from "@/lib/utils"

interface PriceDisplayProps {
  price: number
  discountPercentage: number
  className?: string
}

export function PriceDisplay({
  price,
  discountPercentage,
  className = "",
}: PriceDisplayProps) {
  const discountedPrice = calculateDiscountedPrice(price, discountPercentage)
  const hasDiscount = discountPercentage > 0

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-lg font-bold text-primary">
        {formatPrice(discountedPrice)}
      </span>
      {hasDiscount && (
        <>
          <span className="text-sm text-muted line-through">
            {formatPrice(price)}
          </span>
          <span className="rounded bg-badge px-2 py-0.5 text-xs font-semibold text-badge-text">
            -{discountPercentage.toFixed(0)}%
          </span>
        </>
      )}
    </div>
  )
}
