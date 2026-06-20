import { SkeletonPageHeader } from '@/components/ui/Skeleton'
import { Container } from '@/components/ui/Container'

export default function SertifikasiLoading() {
  return (
    <>
      <SkeletonPageHeader />
      <section className="py-16 lg:py-24 bg-gray-50 min-h-screen">
        <Container size="lg">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-xl bg-white border border-gray-100 p-6 shadow-sm">
                <div className="w-14 h-14 rounded-xl bg-gray-200 animate-pulse mb-4" />
                <div className="h-5 w-3/4 bg-gray-200 animate-pulse rounded mb-2" />
                <div className="h-3 w-1/2 bg-gray-200 animate-pulse rounded mb-3" />
                <div className="space-y-2">
                  <div className="h-3 w-full bg-gray-200 animate-pulse rounded" />
                  <div className="h-3 w-5/6 bg-gray-200 animate-pulse rounded" />
                </div>
                <div className="h-5 w-16 rounded-full bg-gray-200 animate-pulse mt-3" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
