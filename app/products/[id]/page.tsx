import Link from "next/link"
import { ProductImage } from "@/components/product-image"
import { notFound } from "next/navigation"
import { fetchProductById, fetchProducts } from "@/lib/api/products"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { PriceDisplay } from "@/components/price-display"
import { RatingStars } from "@/components/rating-stars"
import { ProductGrid } from "@/components/product-grid"
import type { Product } from "@/lib/types/product"

interface ProductPageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ category?: string }>
}

export async function generateStaticParams() {
  const products = await fetchProducts(100, 0)
  return products.products.map((product) => ({
    id: product.id.toString(),
  }))
}

export default async function ProductPage({
  params,
  searchParams,
}: ProductPageProps) {
  const { id } = await params
  let product: Product
  let relatedProducts: Product[] = []
  const { category } = await searchParams

  try {
    product = await fetchProductById(Number(id))
    const allProducts = await fetchProducts(20, 0)
    relatedProducts = allProducts.products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4)
  } catch (error) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          prefetch
          href={`/${category ? `?category=${category}` : ""}`}
          className="text-link hover:text-link-hover"
        >
          ← Back to products
        </Link>
      </div>

      <div className="mb-12 grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square w-full overflow-hidden  border border-border">
          <ProductImage
            priority
            src={product.images[0] || product.thumbnail}
            alt={product.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="mb-4 text-3xl font-bold text-primary">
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

          <div className="mb-6 space-y-2 text-sm text-secondary">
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
                <span className="text-success">{product.stock} available</span>
              ) : (
                <span className="text-error">Out of stock</span>
              )}
            </p>
            <p>
              <span className="font-semibold">SKU:</span> {product.sku}
            </p>
          </div>

          <div className="mb-6">
            <AddToCartButton product={product} />
          </div>

          <div className="mt-auto  border border-border bg-surface p-4">
            <h3 className="mb-2 font-semibold text-primary">
              Shipping Information
            </h3>
            <p className="text-sm text-secondary">
              {product.shippingInformation}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-4 text-2xl font-bold text-primary">Description</h2>
        <p className="text-secondary">{product.description}</p>
      </div>

      {product.reviews.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-4 text-2xl font-bold text-primary">
            Reviews ({product.reviews.length})
          </h2>
          <div className="space-y-4">
            {product.reviews.map((review, index) => (
              <div key={index} className=" border border-border bg-surface p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-primary">
                      {review.reviewerName}
                    </p>
                    <RatingStars rating={review.rating} />
                  </div>
                  <p className="text-sm text-muted">
                    {new Date(review.date).toLocaleDateString()}
                  </p>
                </div>
                <p className="text-secondary">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {relatedProducts.length > 0 && (
        <div>
          <h2 className="mb-4 text-2xl font-bold text-primary">
            Related Products
          </h2>
          <ProductGrid products={relatedProducts} />
        </div>
      )}
    </div>
  )
}
