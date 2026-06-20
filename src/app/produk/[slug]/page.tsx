import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SanityImage } from "@/components/ui/SanityImage";
import { CtaSection } from "@/components/sections/CtaSection";
import { ProductSchema } from "@/components/ui/JsonLd";
import { getProducts, getContactInfo } from "@/lib/sanity/api";
import { ArrowLeft, Droplet, Sparkles, CheckCircle, Package, Ruler, Hash } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>
}

const fallbackProducts = [
  { _id: "1", slug: { current: "megavin-mini-120" }, name: "MegaVin Mini", category: "Cup", volume: "120 ml", volumeMl: 120, packSize: "48 pcs per dus", sku: null, description: "Kemasan gelas mini praktis untuk sekali teguk. Cocok untuk acara besar, seminar, dan konsumsi cepat.", features: ["Ukuran mini praktis", "Sekali minum", "Cocok untuk acara besar", "Ekonomis"] },
  { _id: "2", slug: { current: "megavin-cup-240" }, name: "MegaVin Cup", category: "Cup", volume: "240 ml", volumeMl: 240, packSize: "48 pcs per dus", sku: null, description: "Kemasan gelas plastik segel untuk sekali minum. Cocok untuk acara, meeting, konsumsi kantor, dan rumah tangga.", features: ["Higienis dengan tutup segel", "Praktis untuk sekali minum", "Ekonomis", "Cocok untuk acara besar"] },
  { _id: "3", slug: { current: "megavin-botol-600" }, name: "MegaVin Botol", category: "Botol", volume: "600 ml", volumeMl: 600, packSize: "24 pcs per dus", sku: "8995128100027", description: "Kemasan botol ukuran sedang yang pas untuk aktivitas sehari-hari. Mudah dibawa ke mana pun Anda pergi.", features: ["Ergonomis & mudah digenggam", "Tutup anti bocor", "Cocok untuk bekal sekolah/kantor", "Harga terjangkau"] },
  { _id: "4", slug: { current: "megavin-botol-1500" }, name: "MegaVin Botol", category: "Botol", volume: "1500 ml", volumeMl: 1500, packSize: "12 pcs per dus", sku: null, description: "Kemasan botol besar untuk hidrasi optimal sepanjang hari. Ideal untuk olahraga, perjalanan, dan keluarga.", features: ["Ukuran besar ekonomis", "Cocok untuk keluarga", "Mengurangi sampah botol kecil", "Pas untuk stok rumah"] },
  { _id: "5", slug: { current: "megavin-galon-19" }, name: "MegaVin Galon", category: "Galon", volume: "19 Liter", volumeMl: 19000, packSize: "1 unit", sku: null, description: "Kemasan galon isi ulang untuk kebutuhan air minum rumah tangga dan perkantoran. Praktis dan higienis.", features: ["Isi ulang / refill", "Higienis & aman", "Ekonomis & ramah lingkungan", "Tersedia layanan antar"] },
]

export async function generateStaticParams() {
  const products = await getProducts()
  if (products.length > 0) return products.map((p: any) => ({ slug: p.slug.current }))
  return fallbackProducts.map((p) => ({ slug: p.slug.current }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const products = await getProducts()
  const product = products.find((p: any) => p.slug.current === slug) || fallbackProducts.find((p) => p.slug.current === slug)
  if (!product) return { title: "Produk Tidak Ditemukan" }

  return {
    title: `${product.name} ${product.volume}`,
    description: product.description,
    openGraph: {
      title: `${product.name} ${product.volume} | MegaVin`,
      description: product.description,
    },
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params
  const [products, contactInfo] = await Promise.all([
    getProducts(),
    getContactInfo(),
  ])
  const product = products.find((p: any) => p.slug.current === slug) || fallbackProducts.find((p) => p.slug.current === slug)
  if (!product) notFound()

  const waContact = contactInfo?.find((c: any) => c.whatsapp)
  const waNumber = waContact?.whatsapp || '628117848033'

  return (
    <>
      <ProductSchema
        name={`${product.name} ${product.volume}`}
        description={product.description}
        sku={product.sku ?? undefined}
        category={product.category}
      />

      <section className="pt-28 pb-16 lg:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900">
        <Container size="lg">
          <Link href="/produk" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Kembali ke Produk
          </Link>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center overflow-hidden aspect-[4/3]">
              {product.mainImage ? (
                <SanityImage source={product.mainImage} alt={product.name} fill className="p-12" sizes="(max-width: 1024px) 100vw, 50vw" priority />
              ) : (
                <Droplet className="w-48 h-48 text-primary-300" />
              )}
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Badge variant="primary" size="md" className="bg-white/10 text-white border-white/20">{product.category}</Badge>
                <Badge variant="outline" size="md" className="border-white/30 text-white/80">{product.volume}</Badge>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white">{product.name} {product.volume}</h1>
              <p className="text-lg text-white/80">{product.description}</p>

              <div className="flex flex-wrap gap-2">
                {(product.features || []).map((f: string, i: number) => (
                  <span key={i} className="inline-flex items-center gap-1.5 text-sm text-white bg-white/10 px-3 py-1.5 rounded-full">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400" />{f}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <Package className="w-5 h-5 text-secondary-300 mb-1" />
                  <p className="text-xs text-white/60">Kemasan</p>
                  <p className="text-sm font-medium text-white">{product.packSize}</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <Ruler className="w-5 h-5 text-secondary-300 mb-1" />
                  <p className="text-xs text-white/60">Volume</p>
                  <p className="text-sm font-medium text-white">{product.volumeMl >= 1000 ? `${product.volumeMl / 1000} L` : `${product.volumeMl} ml`}</p>
                </div>
              </div>

              {product.sku && (
                <div className="flex items-center gap-2 text-sm text-white/50">
                  <Hash className="w-4 h-4" /> SKU: <span className="font-mono">{product.sku}</span>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <Button variant="primary" size="lg" className="bg-red-600 text-white hover:bg-red-700" asChild>
                  <a href={`https://wa.me/${waNumber}?text=Halo%20MegaVin,%20saya%20ingin%20pesan%20${encodeURIComponent(product.name + ' ' + product.volume)}`} target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a>
                </Button>
                <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10" asChild>
                  <Link href="/kontak">Hubungi Kami</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24 bg-gray-50">
        <Container size="lg">
          <Card className="max-w-3xl mx-auto">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Informasi Produk</h2>
              <div className="space-y-4 text-gray-600">
                <p>{product.description}</p>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Keunggulan Produk:</h3>
                  <ul className="space-y-2">
                    {(product.features || []).map((f: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-primary-500 mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-500">
                    Untuk pemesanan dalam jumlah besar (grosir/distributor), silakan hubungi tim pemasaran kami melalui WhatsApp atau halaman kontak.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Container>
      </section>

      <CtaSection />
    </>
  )
}
