'use client'

import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Droplet } from 'lucide-react'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'

export function CtaSection() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-r from-red-600 to-red-800 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-red-300/15 blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary-400/10 blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>
      <Container size="lg" className="relative z-10">
        <AnimateOnScroll variant="fade-up" className="text-center max-w-3xl mx-auto">
          <Droplet className="w-12 h-12 text-red-200 mx-auto mb-6 animate-float-slow" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Siap Bermitra dengan MegaVin?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Jadilah distributor atau mitra bisnis kami. Kami membuka peluang kerja sama untuk distribusi produk MegaVin di wilayah Anda.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="primary" size="lg" className="bg-white text-red-700 hover:bg-gray-100 hover:scale-105 transition-transform" asChild>
              <Link href="/kontak">Hubungi Kami <ArrowRight className="w-5 h-5" /></Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10" asChild>
              <Link href="/produk">Lihat Katalog Produk</Link>
            </Button>
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  )
}
