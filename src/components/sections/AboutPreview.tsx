'use client'

import { Shield, Award, Droplet, Heart, Factory, RefreshCw } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'

const fallbackHighlights = [
  {
    icon: 'Shield', title: 'Standar SNI & Depkes', desc: 'Produk telah memenuhi standar kesehatan RI dan SNI AMDK, terjamin aman dikonsumsi.',
  },
  {
    icon: 'Droplet', title: 'Sumber Air Berkualitas', desc: 'Berasal dari sumber alami pilihan yang terlindungi, melalui proses filtrasi modern.',
  },
  {
    icon: 'Award', title: 'Berpengalaman', desc: 'Lebih dari 30 tahun berkarya di industri AMDK di Sumatera Selatan.',
  },
  {
    icon: 'Factory', title: 'Produksi Higienis', desc: 'Proses produksi inline dengan teknologi ozonisasi untuk menjaga kemurnian air.',
  },
  {
    icon: 'Heart', title: 'Kesehatan Keluarga', desc: 'Kaya mineral alami yang baik untuk kesehatan tulang dan metabolisme tubuh.',
  },
  {
    icon: 'RefreshCw', title: 'Ramah Lingkungan', desc: 'Kemasan galon isi ulang mengurangi sampah plastik sekali pakai.',
  },
]

interface AboutPreviewProps {
  aboutSection?: any
}

export function AboutPreview({ aboutSection }: AboutPreviewProps) {
  const highlights = aboutSection?.highlights?.length
    ? aboutSection.highlights.map((h: any, i: number) => ({
        icon: h.icon || fallbackHighlights[i]?.icon || 'Shield',
        title: h.title || fallbackHighlights[i]?.title || '',
        desc: h.description || h.desc || fallbackHighlights[i]?.desc || '',
      }))
    : fallbackHighlights

  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container size="lg">
        <AnimateOnScroll variant="fade-up" className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-1 rounded-full bg-red-500" />
          </div>
          <Badge variant="primary" size="md" className="mb-4">Tentang Kami</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Mengapa Memilih MegaVin?
          </h2>
          <p className="text-gray-600 text-lg">
            PT Mars Lestari berkomitmen menghadirkan air minum berkualitas dengan standar keamanan dan hygiene tertinggi untuk keluarga Indonesia.
          </p>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item: { icon: string; title: string; desc: string }, i: number) => (
            <AnimateOnScroll key={i} variant="fade-up" delay={i * 100}>
              <div className="group p-6 rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary-100 group-hover:scale-110 transition-all duration-300">
                  {item.icon === 'Shield' && <Shield className="w-6 h-6 text-primary-600" />}
                  {item.icon === 'Award' && <Award className="w-6 h-6 text-red-600" />}
                  {item.icon === 'Droplet' && <Droplet className="w-6 h-6 text-primary-600" />}
                  {item.icon === 'Heart' && <Heart className="w-6 h-6 text-primary-600" />}
                  {item.icon === 'Factory' && <Factory className="w-6 h-6 text-primary-600" />}
                  {item.icon === 'RefreshCw' && <RefreshCw className="w-6 h-6 text-primary-600 group-hover:rotate-180 transition-transform duration-500" />}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>
  )
}
