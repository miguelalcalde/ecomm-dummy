"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store/cart-store";
import type { Product } from "@/lib/types/product";
import { PriceDisplay } from "./PriceDisplay";
import { RatingStars } from "./RatingStars";
import { truncateText } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square w-full overflow-hidden"
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-gray-900 dark:text-white">
            {product.title}
          </h3>
        </Link>
        <p className="mb-3 flex-1 text-sm text-gray-600 dark:text-gray-400">
          {truncateText(product.description, 100)}
        </p>
        <div className="mb-3">
          <RatingStars rating={product.rating} />
        </div>
        <div className="mb-4">
          <PriceDisplay
            price={product.price}
            discountPercentage={product.discountPercentage}
          />
        </div>
        <button
          onClick={() => addItem(product)}
          disabled={product.stock === 0}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 dark:disabled:bg-gray-700 dark:disabled:text-gray-400"
        >
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
