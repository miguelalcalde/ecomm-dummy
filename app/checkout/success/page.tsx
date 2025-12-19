import Link from "next/link"
import { formatPrice } from "@/lib/utils"

interface CheckoutSuccessPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function CheckoutSuccessPage({
  searchParams,
}: CheckoutSuccessPageProps) {
  // Access searchParams to make this component dynamic, allowing Math.random()
  await searchParams

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success">
            <svg
              className="h-8 w-8 text-background"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>
        <h1 className="mb-4 text-4xl font-bold text-primary">
          Order Placed Successfully!
        </h1>
        <p className="mb-8 text-lg text-secondary">
          Thank you for your purchase. Your order has been received and will be
          processed shortly.
        </p>
        <div className="mb-8  border border-border bg-surface p-6">
          <p className="mb-2 text-sm text-secondary">
            You will receive a confirmation email shortly with your order
            details.
          </p>
          <p className="text-sm text-secondary">
            Order Number: #
            {Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className=" bg-button-primary px-6 py-3 text-button-primary-text transition-colors hover:bg-button-hover"
          >
            Continue Shopping
          </Link>
          <Link
            href="/cart"
            className=" border border-border px-6 py-3 text-primary transition-colors hover:bg-subtle"
          >
            View Cart
          </Link>
        </div>
      </div>
    </div>
  )
}
