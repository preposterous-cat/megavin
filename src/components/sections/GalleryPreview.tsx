'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { SanityImage } from '@/components/ui/SanityImage'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { Lightbox } from '@/components/ui/Lightbox'
import { fallbackGallery } from '@/lib/gallery-fallback'
import { ImageIcon, ArrowRight } from 'lucide-react'

interface GalleryItem {
  _id: string
  title: string
  image?: any
  description?: string
  category?: string
  date?: string
}

interface GalleryPreviewProps {
  gallery?: GalleryItem[]
}

export function GalleryPreview({ gallery }: GalleryPreviewProps) {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null)
  const items = gallery?.length ? gallery.slice(0, 4) : fallbackGallery

  return (
    <>
      <section className="py-20 lg:py-28 bg-white">
        <Container size="lg">
          <AnimateOnScroll variant="fade-up" className="text-center max-w-3xl mx-auto mb-14">
            <Badge variant="primary" size="md" className="mb-4">Galeri</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Dokumentasi Kami
            </h2>
            <p className="text-gray-600 text-lg">
              Lihat langsung aktivitas produksi, fasilitas pabrik, dan produk MegaVin.
            </p>
          </AnimateOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {items.map((item: GalleryItem, i: number) => (
              <AnimateOnScroll key={item._id} variant="fade-up" delay={i * 100}>
                <button
                  onClick={() => setLightboxItem(item)}
                  className="group block w-full rounded-xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 text-left"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {item.image ? (
                      <SanityImage source={item.image} alt={item.title} fill className="group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50">
                        <div className="text-center">
                          <ImageIcon className="w-12 h-12 text-primary-300 mx-auto mb-2" />
                          <p className="text-xs text-primary-400">{item.category || 'Galeri'}</p>
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <Badge variant="primary" size="sm" className="bg-white/90 text-primary-700 border-0 mb-1">{item.category || 'Lainnya'}</Badge>
                      <p className="text-white text-sm font-medium truncate">{item.title}</p>
                    </div>
                  </div>
                  <div className="p-3">
                    <Badge variant="primary" size="sm" className="mb-1">{item.category || 'Lainnya'}</Badge>
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{item.title}</h3>
                  </div>
                </button>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll variant="fade-up" className="text-center mt-10">
            <Button variant="primary" size="lg" asChild>
              <Link href="/galeri" className="gap-2">
                Lihat Semua <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </AnimateOnScroll>
        </Container>
      </section>

      {lightboxItem && (
        <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
      )}
    </>
  )
}
