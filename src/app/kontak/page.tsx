import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { getContactInfo } from '@/lib/sanity/api'
import { KontakClient } from './kontak-client'

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi PT Mars Lestari (MegaVin) — telepon, WhatsApp, email, atau kunjungi pabrik di Banyuasin dan kantor pemasaran di Palembang.",
  openGraph: {
    title: "Kontak MegaVin",
    description: "Hubungi tim MegaVin untuk informasi produk, distribusi, dan kerja sama.",
  },
}

export default async function KontakPage() {
  const contactInfo = await getContactInfo()

  const banyuasin = contactInfo?.find((c: any) =>
    c.label?.toLowerCase().includes('banyuasin') || c.label?.toLowerCase().includes('pusat')
  ) || null

  const palembang = contactInfo?.find((c: any) =>
    c.label?.toLowerCase().includes('palembang') || c.label?.toLowerCase().includes('marketing')
  ) || null

  return (
    <>
      <section className="pt-28 pb-16 lg:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900">
        <Container size="lg">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="primary" size="md" className="mb-4 bg-white/10 text-white border-white/20">Kontak</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Hubungi Kami</h1>
            <p className="text-lg text-white/80">
              Punya pertanyaan, ingin menjadi distributor, atau butuh informasi produk? Kami siap membantu.
            </p>
          </div>
        </Container>
      </section>

      <KontakClient banyuasin={banyuasin} palembang={palembang} />
    </>
  )
}
