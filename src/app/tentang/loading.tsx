import { SkeletonPageHeader } from '@/components/ui/Skeleton'
import { Container } from '@/components/ui/Container'
import { Skeleton } from '@/components/ui/Skeleton'

export default function TentangLoading() {
  return (
    <>
      <SkeletonPageHeader />
      <section className="py-16 lg:py-24 bg-white">
        <Container size="lg">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="h-6 w-40 bg-gray-200 animate-pulse rounded" />
              <div className="h-10 w-3/4 bg-gray-200 animate-pulse rounded" />
              <div className="space-y-3">
                <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
                <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
                <div className="h-4 w-5/6 bg-gray-200 animate-pulse rounded" />
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-primary-50 to-secondary-50 p-12 flex items-center justify-center">
              <Skeleton className="h-40 w-40 rounded-full" />
            </div>
          </div>
        </Container>
      </section>
      <section className="py-16 lg:py-24 bg-gray-50">
        <Container size="lg">
          <div className="h-6 w-36 bg-gray-200 animate-pulse rounded mx-auto mb-14" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="text-center p-6 rounded-xl bg-white border border-gray-100">
                <div className="w-14 h-14 rounded-xl bg-gray-200 animate-pulse mx-auto mb-4" />
                <div className="h-5 w-24 bg-gray-200 animate-pulse rounded mx-auto mb-2" />
                <div className="h-3 w-32 bg-gray-200 animate-pulse rounded mx-auto" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
