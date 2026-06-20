'use client'

import { Container } from '@/components/ui/Container'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { SanityImage } from '@/components/ui/SanityImage'
import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { MapEmbed } from '@/components/ui/MapEmbed'
import { useCompany } from '@/lib/company-context'

const fallbackFactory = {
  name: 'Pabrik Banyuasin',
  address: 'RT 029, RW 007, Banyuasin, Sumatera Selatan 30961',
  city: 'Banyuasin',
  province: 'Sumatera Selatan',
  facilities: ['Mesin Filtrasi Modern', 'Sistem Ozonisasi', 'Laboratorium QC', 'Gudang Produk Jadi', 'Area Pengisihan Galon'],
  capacity: 'Kapasitas produksi sesuai permintaan pasar',
  isHeadOffice: true,
}

interface FactoryPreviewProps {
  factories?: any[]
}

export function FactoryPreview({ factories: factoriesProp }: FactoryPreviewProps) {
  const { phoneNumber } = useCompany()
  const data = factoriesProp?.length ? factoriesProp : [fallbackFactory]
  const factory = data[0]

  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container size="lg">
        <AnimateOnScroll variant="fade-up" className="text-center max-w-3xl mx-auto mb-14">
          <Badge variant="primary" size="md" className="mb-4">Fasilitas</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Pabrik & Fasilitas Produksi
          </h2>
          <p className="text-gray-600 text-lg">
            Berlokasi di Banyuasin, Sumatera Selatan, pabrik kami dilengkapi teknologi modern untuk menjamin kualitas produk.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll variant="fade-up" delay={200}>
          <Card className="max-w-4xl mx-auto hover:shadow-lg transition-shadow">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">{factory.name}</h3>
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary-500" />
                    <span>{factory.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="w-4 h-4 shrink-0 text-primary-500" />
                    <span>{factory.phone || phoneNumber}</span>
                  </div>
                  {factory.capacity && (
                    <p className="text-sm text-primary-600 font-medium">{factory.capacity}</p>
                  )}
                  <div className="pt-2">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Fasilitas Unggulan:</h4>
                    <ul className="space-y-1.5">
                      {factory.facilities.map((f: string, i: number) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden bg-gradient-to-br from-primary-50 to-secondary-50">
                  <MapEmbed query="Banyuasin, Sumatera Selatan 30961" title="Pabrik Banyuasin" height={300} />
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimateOnScroll>
      </Container>
    </section>
  )
}
