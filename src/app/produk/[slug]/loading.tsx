import { Container } from '@/components/ui/Container'
import { Skeleton } from '@/components/ui/Skeleton'

export default function ProductDetailLoading() {
  return (
    <>
      <section className="pt-28 pb-16 lg:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900">
        <Container size="lg">
          <div className="h-5 w-40 bg-white/10 animate-pulse rounded mb-8" />
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/3] rounded-2xl bg-white/5 border border-white/10">
              <div className="w-full h-full bg-white/5 animate-pulse rounded-2xl" />
            </div>
            <div className="space-y-6">
              <div className="flex gap-3">
                <div className="h-6 w-20 rounded-full bg-white/10 animate-pulse" />
                <div className="h-6 w-24 rounded-full bg-white/10 animate-pulse" />
              </div>
              <div className="h-10 w-3/4 bg-white/10 animate-pulse rounded" />
              <div className="space-y-2">
                <div className="h-4 w-full bg-white/10 animate-pulse rounded" />
                <div className="h-4 w-5/6 bg-white/10 animate-pulse rounded" />
              </div>
              <div className="flex flex-wrap gap-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-8 w-28 rounded-full bg-white/10 animate-pulse" />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-20 rounded-xl bg-white/5 animate-pulse" />
                <div className="h-20 rounded-xl bg-white/5 animate-pulse" />
              </div>
              <div className="flex gap-3">
                <div className="h-12 w-44 rounded-xl bg-white/10 animate-pulse" />
                <div className="h-12 w-36 rounded-xl bg-white/10 animate-pulse" />
              </div>
            </div>
          </div>
        </Container>
      </section>
      <section className="py-16 lg:py-24 bg-gray-50 min-h-[40vh]">
        <Container size="lg">
          <div className="max-w-3xl mx-auto">
            <div className="rounded-xl bg-white p-8 space-y-4">
              <div className="h-8 w-48 bg-gray-200 animate-pulse rounded" />
              <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
              <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
              <div className="h-4 w-3/4 bg-gray-200 animate-pulse rounded" />
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
