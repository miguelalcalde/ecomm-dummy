import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchProductById, fetchProducts } from "@/lib/api/products";
import { AddToCartButton } from "@/components/AddToCartButton";
import { PriceDisplay } from "@/components/PriceDisplay";
import { RatingStars } from "@/components/RatingStars";
import { ProductGrid } from "@/components/ProductGrid";
import type { Product } from "@/lib/types/product";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const products = await fetchProducts(100, 0);
  return products.products.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  let product: Product;
  let relatedProducts: Product[] = [];

  try {
    product = await fetchProductById(Number(id));
    const allProducts = await fetchProducts(20, 0);
    relatedProducts = allProducts.products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  } catch (error) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          href="/"
          className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          ← Back to products
        </Link>
      </div>

      <div className="mb-12 grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800">
          <Image
            src={product.images[0] || product.thumbnail}
            alt={product.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
            {product.title}
          </h1>

          <div className="mb-4">
            <RatingStars rating={product.rating} />
          </div>

          <div className="mb-6">
            <PriceDisplay
              price={product.price}
              discountPercentage={product.discountPercentage}
            />
          </div>

          <div className="mb-6 space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <p>
              <span className="font-semibold">Brand:</span> {product.brand}
            </p>
            <p>
              <span className="font-semibold">Category:</span>{" "}
              {product.category.replace(/-/g, " ")}
            </p>
            <p>
              <span className="font-semibold">Stock:</span>{" "}
              {product.stock > 0 ? (
                <span className="text-green-600 dark:text-green-400">
                  {product.stock} available
                </span>
              ) : (
                <span className="text-red-600 dark:text-red-400">
                  Out of stock
                </span>
              )}
            </p>
            <p>
              <span className="font-semibold">SKU:</span> {product.sku}
            </p>
          </div>

          <div className="mb-6">
            <AddToCartButton product={product} />
          </div>

          <div className="mt-auto rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
            <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
              Shipping Information
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {product.shippingInformation}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
          Description
        </h2>
        <p className="text-gray-700 dark:text-gray-300">
          {product.description}
        </p>
      </div>

      {product.reviews.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
            Reviews ({product.reviews.length})
          </h2>
          <div className="space-y-4">
            {product.reviews.map((review, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {review.reviewerName}
                    </p>
                    <RatingStars rating={review.rating} />
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(review.date).toLocaleDateString()}
                  </p>
                </div>
                <p className="text-gray-700 dark:text-gray-300">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {relatedProducts.length > 0 && (
        <div>
          <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
            Related Products
          </h2>
          <ProductGrid products={relatedProducts} />
        </div>
      )}
    </div>
  );
}
