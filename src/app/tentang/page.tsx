import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { AboutPreview } from '@/components/sections/AboutPreview'
import { CtaSection } from '@/components/sections/CtaSection'
import { Shield, Award, Target, Eye, Heart, Droplet, type LucideIcon } from 'lucide-react'
import { fetchAboutPage } from '@/lib/sanity/fetch'
import { PortableText } from '@portabletext/react'

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "PT Mars Lestari — produsen AMDK MegaVin sejak 1994. Pelajari sejarah, nilai perusahaan, dan komitmen kualitas kami di Banyuasin, Sumatera Selatan.",
  openGraph: {
    title: "Tentang PT Mars Lestari (MegaVin)",
    description: "Produsen Air Minum Dalam Kemasan berkualitas dari Sumatera Selatan sejak 1994.",
  },
}

const fallbackMilestones = [
  { year: 1994, title: 'Pendirian Perusahaan', desc: 'PT Mars Lestari didirikan di Banyuasin, Sumatera Selatan sebagai perusahaan AMDK.' },
  { year: 2002, title: 'Merek MegaVin', desc: 'Merek MegaVin mulai dipasarkan secara luas di wilayah Palembang dan sekitarnya.' },
  { year: 2015, title: 'Sertifikasi SNI', desc: 'Produk MegaVin memperoleh sertifikasi SNI 01-3553-1996 untuk AMDK.' },
  { year: 2018, title: 'Pengembangan SDM', desc: 'Perusahaan mengadakan pelatihan berkelanjutan untuk meningkatkan kualitas produksi.' },
  { year: 2024, title: 'Pertumbuhan 12.56%', desc: 'Mencatat pertumbuhan penjualan bersih sebesar 12.56% dengan aset tumbuh 13.45%.' },
]

const fallbackValues = [
  { icon: Shield, title: 'Kualitas', desc: 'Mengedepankan standar kualitas tertinggi dalam setiap tetes air yang diproduksi.' },
  { icon: Heart, title: 'Kesehatan', desc: 'Berkomitmen menyediakan air minum yang sehat dan aman untuk seluruh keluarga.' },
  { icon: Award, title: 'Integritas', desc: 'Menjalankan bisnis dengan jujur, transparan, dan bertanggung jawab.' },
  { icon: Droplet, title: 'Inovasi', desc: 'Terus berinovasi dalam proses produksi untuk menghasilkan produk terbaik.' },
]

export default async function TentangPage() {
  const { company, aboutSection, milestones: milestonesData } = await fetchAboutPage()

  const milestones = milestonesData?.length ? milestonesData : fallbackMilestones
  const values = company?.values?.length
    ? company.values.map((v: any) => ({
        icon: v.icon === 'Shield' ? Shield : v.icon === 'Award' ? Award : v.icon === 'Heart' ? Heart : v.icon === 'Droplet' ? Droplet : Shield,
        title: v.title,
        desc: v.description,
      }))
    : fallbackValues
  return (
    <>
      <section className="pt-28 pb-16 lg:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900">
        <Container size="lg">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="primary" size="md" className="mb-4 bg-white/10 text-white border-white/20">Tentang Kami</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">PT Mars Lestari</h1>
            <p className="text-lg text-white/80">
              Produsen Air Minum Dalam Kemasan (AMDK) bermerek MegaVin yang berlokasi di Banyuasin, Sumatera Selatan. Berpengalaman lebih dari 30 tahun.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <Container size="lg">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <Badge variant="primary">Sekilas Perusahaan</Badge>
              <h2 className="text-3xl font-bold text-gray-900">Air Minum Berkualitas untuk Indonesia</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                {company?.description ? (
                  typeof company.description === 'string' ? (
                    <p>{company.description}</p>
                  ) : (
                    <PortableText value={company.description} />
                  )
                ) : (
                  <>
                    <p>
                      <strong>PT Mars Lestari</strong> adalah perusahaan yang bergerak di bidang Air Minum Dalam Kemasan (AMDK) 
                      dengan merek dagang <strong>MegaVin</strong>. Berdiri sejak tahun 1994, perusahaan ini telah 
                      berpengalaman lebih dari 30 tahun dalam memproduksi air minum berkualitas.
                    </p>
                    <p>
                      Berlokasi di <strong>Kabupaten Banyuasin, Sumatera Selatan</strong>, PT Mars Lestari memiliki pabrik 
                      dengan teknologi pengolahan air modern yang meliputi sistem filtrasi, ozonisasi, dan pengemasan 
                      higienis untuk menjamin kualitas produk.
                    </p>
                    <p>
                      Produk MegaVin hadir dalam empat varian kemasan: Cup 240 ml, Botol 600 ml, Botol 1500 ml, 
                      dan Galon 19 liter — siap memenuhi kebutuhan air minum keluarga Indonesia.
                    </p>
                  </>
                )}
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-primary-50 to-secondary-50 p-12 flex items-center justify-center">
              <div className="text-center">
                <Droplet className="w-40 h-40 text-primary-200 mx-auto" />
                <p className="text-primary-600 font-bold text-lg mt-4">MegaVin</p>
                <p className="text-primary-400 text-sm">Since 1994</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24 bg-gray-50">
        <Container size="lg">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <Badge variant="primary" size="md" className="mb-4">Nilai Perusahaan</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Nilai-Nilai Inti Kami</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v: { icon: LucideIcon; title: string; desc: string }, i: number) => (
              <div key={i} className="text-center p-6 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <Container size="lg">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <Badge variant="primary" size="md" className="mb-4">Perjalanan</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Sejarah Perusahaan</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative border-l-2 border-primary-200 pl-8 space-y-10">
              {milestones.map((m: any, i: number) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-primary-600 border-4 border-white shadow" />
                  <Badge variant="primary" size="sm" className="mb-2">{m.year}</Badge>
                  <h3 className="text-lg font-semibold text-gray-900">{m.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">{m.description || m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <AboutPreview aboutSection={aboutSection} />
      <CtaSection />
    </>
  )
}
