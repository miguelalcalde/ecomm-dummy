export default function ProductLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 h-6 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-800"></div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="aspect-square w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800"></div>
        <div className="space-y-4">
          <div className="h-8 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-800"></div>
          <div className="h-4 w-1/2 animate-pulse rounded bg-gray-200 dark:bg-gray-800"></div>
          <div className="h-6 w-1/3 animate-pulse rounded bg-gray-200 dark:bg-gray-800"></div>
          <div className="h-32 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-800"></div>
        </div>
      </div>
    </div>
  );
}

