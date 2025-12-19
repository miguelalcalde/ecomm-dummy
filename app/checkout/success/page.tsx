import Link from "next/link";
import { formatPrice } from "@/lib/utils";

interface CheckoutSuccessPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CheckoutSuccessPage({
  searchParams,
}: CheckoutSuccessPageProps) {
  // Access searchParams to make this component dynamic, allowing Math.random()
  await searchParams;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
            <svg
              className="h-8 w-8 text-green-600 dark:text-green-400"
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
        <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
          Order Placed Successfully!
        </h1>
        <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
          Thank you for your purchase. Your order has been received and will be
          processed shortly.
        </p>
        <div className="mb-8 rounded-lg border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-900">
          <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">
            You will receive a confirmation email shortly with your order
            details.
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Order Number: #
            {Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
          <Link
            href="/cart"
            className="rounded-lg border border-gray-300 px-6 py-3 text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            View Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
