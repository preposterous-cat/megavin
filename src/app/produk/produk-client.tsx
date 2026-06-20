'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Droplet, Sparkles, Filter } from 'lucide-react'
import { useCompany } from '@/lib/company-context'
import { Container } from '@/components/ui/Container'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { SanityImage } from '@/components/ui/SanityImage'
import { CtaSection } from '@/components/sections/CtaSection'
import { Pagination } from '@/components/ui/Pagination'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 10

const fallbackProducts = [
  { id: 'cup-120', slug: 'megavin-mini-120', name: 'MegaVin Mini', category: 'Cup', volume: '120 ml', packSize: '48 pcs per dus', sku: '-', description: 'Kemasan gelas mini praktis untuk sekali teguk. Cocok untuk acara besar, seminar, dan konsumsi cepat.', features: ['Ukuran mini praktis', 'Sekali minum', 'Cocok untuk acara besar', 'Ekonomis'], color: 'from-sky-100 to-blue-100' },
  { id: 'cup-240', slug: 'megavin-cup-240', name: 'MegaVin Cup', category: 'Cup', volume: '240 ml', packSize: '48 pcs per dus', sku: '-', description: 'Kemasan gelas plastik segel untuk sekali minum. Cocok untuk acara, meeting, konsumsi kantor, dan rumah tangga.', features: ['Higienis dengan tutup segel', 'Praktis untuk sekali minum', 'Ekonomis', 'Cocok untuk acara besar'], color: 'from-blue-100 to-cyan-100' },
  { id: 'botol-600', slug: 'megavin-botol-600', name: 'MegaVin Botol', category: 'Botol', volume: '600 ml', packSize: '24 pcs per dus', sku: '8995128100027', description: 'Kemasan botol ukuran sedang yang pas untuk aktivitas sehari-hari. Mudah dibawa ke mana pun Anda pergi.', features: ['Ergonomis & mudah digenggam', 'Tutup anti bocor', 'Cocok untuk bekal sekolah/kantor', 'Harga terjangkau'], color: 'from-blue-50 to-cyan-50' },
  { id: 'botol-1500', slug: 'megavin-botol-1500', name: 'MegaVin Botol', category: 'Botol', volume: '1500 ml', packSize: '12 pcs per dus', sku: '-', description: 'Kemasan botol besar untuk hidrasi optimal sepanjang hari. Ideal untuk olahraga, perjalanan, dan keluarga.', features: ['Ukuran besar ekonomis', 'Cocok untuk keluarga', 'Mengurangi sampah botol kecil', 'Pas untuk stok rumah'], color: 'from-blue-200 to-cyan-200' },
  { id: 'galon-19', slug: 'megavin-galon-19', name: 'MegaVin Galon', category: 'Galon', volume: '19 Liter', packSize: '1 unit', sku: '-', description: 'Kemasan galon isi ulang untuk kebutuhan air minum rumah tangga dan perkantoran. Praktis dan higienis.', features: ['Isi ulang / refill', 'Higienis & aman', 'Ekonomis & ramah lingkungan', 'Tersedia layanan antar'], color: 'from-blue-300 to-cyan-300' },
]

const categories = ['Semua', 'Cup', 'Mini', 'Botol', 'Galon']

interface ProdukPageClientProps {
  products?: any[]
}

export function ProdukPageClient({ products }: ProdukPageClientProps) {
  const data = products?.length ? products : fallbackProducts
  const [activeCategory, setActiveCategory] = useState('Semua')
  const [page, setPage] = useState(1)
  const { waNumber } = useCompany()

  const filtered = activeCategory === 'Semua' ? data : data.filter((p: any) => p.category === activeCategory)
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat)
    setPage(1)
  }

  return (
    <>
      <section className="pt-28 pb-16 lg:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900">
        <Container size="lg">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="primary" size="md" className="mb-4 bg-white/10 text-white border-white/20">Produk Kami</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Produk MegaVin</h1>
            <p className="text-lg text-white/80">Kami menyediakan berbagai pilihan kemasan air minum berkualitas untuk memenuhi kebutuhan Anda, dari konsumsi pribadi hingga kebutuhan acara besar.</p>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24 bg-gray-50">
        <Container size="lg">
          <div className="flex flex-wrap items-center gap-3 mb-12">
            <Filter className="w-5 h-5 text-gray-400" />
            {categories.map((cat) => (
              <button key={cat} onClick={() => handleCategoryChange(cat)} className={cn('px-4 py-2 rounded-full text-sm font-medium transition-all', activeCategory === cat ? 'bg-primary-600 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200')}>{cat}</button>
            ))}
          </div>

          <div className="space-y-12">
            {paginated.map((product: any) => {
              const productSlug = product.slug?.current || product.slug || ''
              return (
                <Card key={product._id || product.id} id={product._id || product.id} className="scroll-mt-24">
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                      <div className="relative rounded-xl bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center overflow-hidden aspect-[4/3]">
                        {product.mainImage ? (
                          <SanityImage source={product.mainImage} alt={product.name} fill className="p-8" sizes="(max-width: 768px) 100vw, 50vw" />
                        ) : (
                          <Droplet className="w-32 h-32 text-primary-300" />
                        )}
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <Badge variant="primary" size="md">{product.category}</Badge>
                          <Badge variant="outline" size="md">{product.volume}</Badge>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">{product.name} {product.volume}</h2>
                        <p className="text-gray-600">{product.description}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {(product.features || []).map((f: string, i: number) => (
                            <span key={i} className="inline-flex items-center gap-1.5 text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                              <Sparkles className="w-3.5 h-3.5 text-primary-500" />{f}
                            </span>
                          ))}
                        </div>
                        <div className="pt-2 space-y-1 text-sm text-gray-500">
                          <p>Kemasan: {product.packSize}</p>
                          {product.sku && product.sku !== '-' && <p className="font-mono">SKU: {product.sku}</p>}
                        </div>
                        <div className="flex gap-3">
                          <Button variant="primary" asChild>
                            <a href={`https://wa.me/${waNumber}?text=Halo%20MegaVin,%20saya%20ingin%20pesan%20${encodeURIComponent(product.name + ' ' + product.volume)}`} target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a>
                          </Button>
                          {productSlug && (
                            <Button variant="outline" asChild>
                              <Link href={`/produk/${productSlug}`}>Detail Produk</Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <Pagination currentPage={page} totalPages={totalPages} totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
        </Container>
      </section>

      <CtaSection />
    </>
  )
}
