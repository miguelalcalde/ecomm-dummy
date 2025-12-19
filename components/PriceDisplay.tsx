import { formatPrice, calculateDiscountedPrice } from "@/lib/utils";

interface PriceDisplayProps {
  price: number;
  discountPercentage: number;
  className?: string;
}

export function PriceDisplay({
  price,
  discountPercentage,
  className = "",
}: PriceDisplayProps) {
  const discountedPrice = calculateDiscountedPrice(price, discountPercentage);
  const hasDiscount = discountPercentage > 0;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-lg font-bold text-gray-900 dark:text-white">
        {formatPrice(discountedPrice)}
      </span>
      {hasDiscount && (
        <>
          <span className="text-sm text-gray-500 line-through dark:text-gray-400">
            {formatPrice(price)}
          </span>
          <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-800 dark:bg-red-900/30 dark:text-red-300">
            -{discountPercentage.toFixed(0)}%
          </span>
        </>
      )}
    </div>
  );
}

