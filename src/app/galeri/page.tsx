import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { fetchGalleryPage } from '@/lib/sanity/fetch'
import { fallbackGallery } from '@/lib/gallery-fallback'
import { GaleriClient } from './galeri-client'

export const metadata: Metadata = {
  title: "Galeri",
  description: "Galeri foto dan media PT Mars Lestari — proses produksi, fasilitas pabrik, dan kegiatan MegaVin di Banyuasin, Sumatera Selatan.",
  openGraph: {
    title: "Galeri MegaVin",
    description: "Foto dan media PT Mars Lestari (MegaVin).",
  },
}

export default async function GalleryPage() {
  const { gallery: galleryData } = await fetchGalleryPage()
  const items = galleryData?.length ? galleryData : fallbackGallery

  return (
    <>
      <section className="pt-28 pb-16 lg:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900">
        <Container size="lg">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="primary" size="md" className="mb-4 bg-white/10 text-white border-white/20">Galeri</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Galeri Media</h1>
            <p className="text-lg text-white/80">
              Dokumentasi kegiatan, fasilitas produksi, dan produk MegaVin.
            </p>
          </div>
        </Container>
      </section>

      <GaleriClient items={items} />
    </>
  )
}
