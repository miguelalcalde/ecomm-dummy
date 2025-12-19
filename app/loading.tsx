import { LoadingSpinner } from "@/components/loading-spinner";

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex justify-center">
        <LoadingSpinner />
      </div>
    </div>
  );
}
