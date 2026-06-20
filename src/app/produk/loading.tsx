import { SkeletonPageHeader } from '@/components/ui/Skeleton'
import { Container } from '@/components/ui/Container'

export default function ProdukLoading() {
  return (
    <>
      <SkeletonPageHeader />
      <section className="py-16 lg:py-24 bg-gray-50 min-h-screen">
        <Container size="lg">
          <div className="flex flex-wrap gap-2 mb-10">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-9 w-24 rounded-full bg-gray-200 animate-pulse" />
            ))}
          </div>
          <div className="space-y-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="rounded-xl bg-white border border-gray-100 p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="aspect-[4/3] rounded-xl bg-gray-200 animate-pulse" />
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <div className="h-6 w-16 rounded-full bg-gray-200 animate-pulse" />
                      <div className="h-6 w-20 rounded-full bg-gray-200 animate-pulse" />
                    </div>
                    <div className="h-8 w-3/4 bg-gray-200 animate-pulse rounded" />
                    <div className="space-y-2">
                      <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
                      <div className="h-4 w-5/6 bg-gray-200 animate-pulse rounded" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[...Array(3)].map((_, j) => (
                        <div key={j} className="h-7 w-24 rounded-full bg-gray-200 animate-pulse" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
