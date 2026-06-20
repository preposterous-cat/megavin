import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-gray-200",
        className,
      )}
    />
  );
}

export function SkeletonCard({ className }: SkeletonProps) {
  return (
    <div className={cn("rounded-xl border border-gray-100 bg-white p-6 shadow-sm", className)}>
      <Skeleton className="h-40 w-full mb-4" />
      <Skeleton className="h-4 w-3/4 mb-2" />
      <Skeleton className="h-3 w-1/2 mb-2" />
      <Skeleton className="h-3 w-full mb-1" />
      <Skeleton className="h-3 w-5/6" />
    </div>
  );
}

export function SkeletonHero() {
  return (
    <div className="min-h-[80vh] bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4 bg-white/10" />
            <Skeleton className="h-4 w-full bg-white/10" />
            <Skeleton className="h-4 w-5/6 bg-white/10" />
            <div className="flex gap-3 pt-4">
              <Skeleton className="h-12 w-36 bg-white/10" />
              <Skeleton className="h-12 w-36 bg-white/10" />
            </div>
            <div className="flex gap-8 pt-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="text-center">
                  <Skeleton className="h-8 w-20 bg-white/10 mb-1" />
                  <Skeleton className="h-3 w-16 bg-white/10" />
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <Skeleton className="h-80 w-80 rounded-full bg-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function SkeletonPageHeader() {
  return (
    <div className="pt-28 pb-16 lg:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Skeleton className="h-6 w-24 bg-white/10 mx-auto mb-4" />
        <Skeleton className="h-12 w-72 bg-white/10 mx-auto mb-4" />
        <Skeleton className="h-4 w-96 bg-white/10 mx-auto" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 4 }: { count?: number }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(count)].map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
