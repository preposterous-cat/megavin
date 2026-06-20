import { SkeletonPageHeader } from '@/components/ui/Skeleton'
import { Container } from '@/components/ui/Container'

export default function PabrikLoading() {
  return (
    <>
      <SkeletonPageHeader />
      <section className="py-16 lg:py-24 bg-gray-50 min-h-screen">
        <Container size="lg">
          <div className="space-y-8">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="rounded-xl bg-white border border-gray-100 p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="h-6 w-32 rounded-full bg-gray-200 animate-pulse" />
                    <div className="h-8 w-3/4 bg-gray-200 animate-pulse rounded" />
                    <div className="space-y-2">
                      <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
                      <div className="h-4 w-4/5 bg-gray-200 animate-pulse rounded" />
                    </div>
                    <div className="space-y-2">
                      {[...Array(4)].map((_, j) => (
                        <div key={j} className="h-4 w-3/4 bg-gray-200 animate-pulse rounded" />
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="h-4 w-32 bg-gray-200 animate-pulse rounded mb-3" />
                    <div className="space-y-2">
                      {[...Array(4)].map((_, j) => (
                        <div key={j} className="h-4 w-full bg-gray-200 animate-pulse rounded" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-6 h-60 rounded-xl bg-gray-200 animate-pulse" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
