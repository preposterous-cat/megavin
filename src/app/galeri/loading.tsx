import { SkeletonPageHeader } from '@/components/ui/Skeleton'
import { Container } from '@/components/ui/Container'

export default function GalleryLoading() {
  return (
    <>
      <SkeletonPageHeader />
      <section className="py-16 lg:py-24 bg-gray-50 min-h-screen">
        <Container size="lg">
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-9 w-20 rounded-full bg-gray-200 animate-pulse" />
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-xl bg-white border border-gray-100 overflow-hidden">
                <div className="aspect-[4/3] bg-gray-200 animate-pulse" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-16 rounded-full bg-gray-200 animate-pulse" />
                  <div className="h-4 w-3/4 bg-gray-200 animate-pulse rounded" />
                  <div className="h-3 w-full bg-gray-200 animate-pulse rounded" />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
