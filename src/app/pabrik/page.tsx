import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CtaSection } from '@/components/sections/CtaSection'
import { MapPin, Phone, Factory, Wrench, CheckCircle, Mail } from 'lucide-react'
import { SanityImage } from '@/components/ui/SanityImage'
import { MapEmbed } from '@/components/ui/MapEmbed'
import { fetchFactoriesPage } from '@/lib/sanity/fetch'

export const metadata: Metadata = {
  title: "Pabrik & Fasilitas",
  description: "Pabrik MegaVin di Banyuasin, Sumatera Selatan dilengkapi teknologi filtrasi modern, ozonisasi, dan laboratorium QC untuk produksi AMDK berkualitas.",
  openGraph: {
    title: "Pabrik & Fasilitas Produksi MegaVin",
    description: "Fasilitas produksi AMDK modern di Banyuasin, Sumatera Selatan.",
  },
}

const fallbackFactories = [
  {
    name: 'Pabrik Utama Banyuasin & Kantor Pusat',
    address: 'RT 029, RW 007, Banyuasin, Sumatera Selatan 30961',
    type: 'Pabrik Produksi & Kantor Pusat',
    facilities: [
      'Unit Filtrasi & Penjernihan Air',
      'Sistem Ozonisasi (Ozone/PH Control)',
      'Mesin Pengisian & Pengemasan Otomatis',
      'Laboratorium Mikrobiologi & Kimia',
      'Gudang Penyimpanan Produk Jadi',
      'Area Pengisian Galon',
    ],
    capacity: 'Produksi berjalan sesuai permintaan pasar regional Sumatera Selatan',
    isHeadOffice: true,
    phone: '0811-7848-033',
  },
]

const fallbackOffice = {
  name: 'Kantor Pemasaran Palembang',
  address: 'JL. Residen Abdul Rozak No. 7, Palembang, Sumatera Selatan 30114',
  phone: '0711-721-1xxx',
  hours: 'Senin - Jumat: 08:00 - 17:00 WIB',
  type: 'Kantor Pemasaran & Distribusi',
}

export default async function PabrikPage() {
  const { factories: factoriesData, contactInfo } = await fetchFactoriesPage()
  const factories = factoriesData?.length ? factoriesData : fallbackFactories

  const palembangOffice = contactInfo?.find((c: any) => c.label?.toLowerCase().includes('palembang'))
    || fallbackOffice
  return (
    <>
      <section className="pt-28 pb-16 lg:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900">
        <Container size="lg">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="primary" size="md" className="mb-4 bg-white/10 text-white border-white/20">Fasilitas</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Pabrik & Fasilitas</h1>
            <p className="text-lg text-white/80">
              Berlokasi strategis di Kabupaten Banyuasin, Sumatera Selatan — berbatasan langsung dengan Kota Palembang.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24 bg-gray-50">
        <Container size="lg">
          <div className="space-y-8">
            {factories.map((f: any, i: number) => (
              <Card key={i}>
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Badge variant="primary" size="md">
                          {f.isHeadOffice ? 'Pusat Produksi' : f.type}
                        </Badge>
                        {f.isHeadOffice && <Badge variant="success" size="sm">Kantor Pusat</Badge>}
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900">{f.name}</h2>
                      <div className="flex items-start gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary-500" />
                        <span>{f.address}</span>
                      </div>
                      {(f.phone || f.contact) && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone className="w-4 h-4 shrink-0 text-primary-500" />
                          <span>{f.phone || f.contact}</span>
                        </div>
                      )}
                      {f.capacity && (
                        <p className="text-sm text-primary-600 font-medium">{f.capacity}</p>
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Wrench className="w-4 h-4 text-primary-500" />
                        Fasilitas & Teknologi
                      </h3>
                      <ul className="space-y-2">
                        {(f.facilities || []).map((item: string, j: number) => (
                          <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {f.address && (
                    <div className="mt-6 rounded-xl overflow-hidden">
                      <MapEmbed query={f.address} title={f.name} height={240} />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8">
            <Card>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4">
                    <Badge variant="primary">Kantor Pemasaran</Badge>
                    <h3 className="text-xl font-bold text-gray-900">{palembangOffice.name}</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary-500" />
                        <span>{palembangOffice.address}</span>
                      </div>
                      {(palembangOffice.phone || palembangOffice.contact) && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 shrink-0 text-primary-500" />
                          <span>{palembangOffice.phone || palembangOffice.contact}</span>
                        </div>
                      )}
                    </div>
                    <Badge variant="outline" size="sm">{palembangOffice.hours || (typeof palembangOffice.businessHours === 'object' ? `Senin-Jumat: ${palembangOffice.businessHours.weekdays || '08:00-17:00'}` : palembangOffice.businessHours) || 'Senin - Jumat: 08:00 - 17:00 WIB'}</Badge>
                  </div>
                  <div className="rounded-xl overflow-hidden">
                    <MapEmbed query={palembangOffice.address || 'Palembang'} title={palembangOffice.name} height={240} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  )
}
