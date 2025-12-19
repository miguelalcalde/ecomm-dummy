"use client";

import { useEffect } from "react";
import { EmptyState } from "@/components/empty-state";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-16">
      <EmptyState
        title="Something went wrong!"
        description={error.message || "An unexpected error occurred"}
        actionLabel="Try again"
        actionHref="/"
      />
    </div>
  );
}
