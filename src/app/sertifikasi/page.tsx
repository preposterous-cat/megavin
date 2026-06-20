import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { CtaSection } from '@/components/sections/CtaSection'
import { fetchCertificationsPage } from '@/lib/sanity/fetch'
import { SertifikasiClient } from './sertifikasi-client'

export const metadata: Metadata = {
  title: "Sertifikasi",
  description: "MegaVin tersertifikasi SNI, Depkes, dan Halal — bukti komitmen mutu dan keamanan produk Air Minum Dalam Kemasan.",
  openGraph: {
    title: "Sertifikasi MegaVin",
    description: "Produk AMDK MegaVin telah memenuhi standar nasional dan regulasi kesehatan.",
  },
}

const fallbackCertifications = [
  {
    name: 'SNI 01-3553-1996',
    issuer: 'Standar Nasional Indonesia (BSN)',
    desc: 'Standar mutu Air Minum Dalam Kemasan yang menjamin keamanan dan kualitas produk.',
    category: 'SNI',
    active: true,
  },
  {
    name: 'Depkes DIP 249.1060.30003',
    issuer: 'Departemen Kesehatan RI',
    desc: 'Izin edar dari Departemen Kesehatan yang memastikan produk aman dikonsumsi.',
    category: 'Kesehatan',
    active: true,
  },
  {
    name: 'Sertifikasi Halal',
    issuer: 'BPJPH / MUI',
    desc: 'Produk telah tersertifikasi halal, terjamin kehalalannya sesuai syariat Islam.',
    category: 'Halal',
    active: true,
  },
]

export default async function SertifikasiPage() {
  const { certifications: certsData } = await fetchCertificationsPage()
  const certifications = certsData?.length ? certsData : fallbackCertifications
  return (
    <>
      <section className="pt-28 pb-16 lg:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900">
        <Container size="lg">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="primary" size="md" className="mb-4 bg-white/10 text-white border-white/20">Sertifikasi</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Sertifikasi & Izin</h1>
            <p className="text-lg text-white/80">
              MegaVin berkomitmen penuh terhadap mutu dan keamanan produk melalui berbagai sertifikasi resmi nasional.
            </p>
          </div>
        </Container>
      </section>

      <SertifikasiClient items={certifications} />

      <CtaSection />
    </>
  )
}
