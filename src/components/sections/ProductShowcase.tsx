"use client";

import Link from "next/link";
import { Droplet, ArrowRight, Sparkles, Shield, Leaf } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SanityImage } from "@/components/ui/SanityImage";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const fallbackProducts = [
  {
    _id: "1",
    name: "MegaVin Cup",
    slug: { current: "megavin-cup" },
    category: "Cup",
    volume: "240 ml",
    volumeMl: 240,
    packSize: "48 pcs",
    description:
      "Kemasan gelas praktis untuk sekali minum. Cocok untuk acara, meeting, dan konsumsi harian.",
    features: ["Higienis", "Praktis", "Ekonomis"],
  },
  {
    _id: "2",
    name: "MegaVin Botol 600ml",
    slug: { current: "megavin-botol-600" },
    category: "Botol",
    volume: "600 ml",
    volumeMl: 600,
    packSize: "24 pcs",
    description:
      "Kemasan botol ukuran sedang, ideal untuk aktivitas sehari-hari.",
    features: ["Ergonomis", "Mudah dibawa", "Segar"],
  },
  {
    _id: "3",
    name: "MegaVin Botol 1500ml",
    slug: { current: "megavin-botol-1500" },
    category: "Botol",
    volume: "1500 ml",
    volumeMl: 1500,
    packSize: "12 pcs",
    description: "Kemasan botol besar untuk hidrasi optimal sepanjang hari.",
    features: ["Ekonomis", "Hemat", "Keluarga"],
  },
  {
    _id: "4",
    name: "MegaVin Galon 19L",
    slug: { current: "megavin-galon" },
    category: "Galon",
    volume: "19 Liter",
    volumeMl: 19000,
    packSize: "1 unit",
    description: "Kemasan galon untuk kebutuhan rumah tangga dan kantor.",
    features: ["Higienis", "Isi ulang", "Ekonomis"],
  },
];

interface ProductShowcaseProps {
  products?: any[];
}

export function ProductShowcase({ products }: ProductShowcaseProps) {
  const data = products?.length ? products : fallbackProducts;

  const getImage = (category: string) => {
    if (category === "Cup") return "/images/cup-placeholder.svg";
    if (category === "Galon") return "/images/galon-placeholder.svg";
    return "/images/bottle-placeholder.svg";
  };

  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <Container size="lg">
        <AnimateOnScroll
          variant="fade-up"
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="flex justify-center mb-4">
            <div className="w-12 h-1 rounded-full bg-red-500" />
          </div>
          <Badge variant="primary" size="md" className="mb-4">
            Produk Kami
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Pilihan Produk MegaVin
          </h2>
          <p className="text-gray-600 text-lg">
            Hadir dalam berbagai ukuran kemasan untuk memenuhi kebutuhan air
            minum berkualitas Anda, kapan pun dan di mana pun.
          </p>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.map((product: any, i: number) => (
            <AnimateOnScroll
              key={product._id}
              variant="fade-up"
              delay={i * 100}
            >
              <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="w-full aspect-square mb-4 rounded-xl bg-gradient-to-br from-primary-50 to-secondary-50 relative overflow-hidden">
                    {product.mainImage ? (
                      <SanityImage
                        source={product.mainImage}
                        alt={product.name}
                        fill
                        className="p-2"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Droplet className="w-20 h-20 text-primary-200" />
                      </div>
                    )}
                  </div>
                  <Badge variant="outline" size="sm" className="mb-2">
                    {product.category}
                  </Badge>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {product.name} {product.volume}
                  </h3>
                  {product.packSize && (
                    <p className="text-sm text-gray-500 mb-2">
                      Isi: {product.packSize}
                    </p>
                  )}
                  <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                    {product.description}
                  </p>
                  {product.features && product.features.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {product.features
                        .slice(0, 3)
                        .map((f: string, fi: number) => (
                          <span
                            key={fi}
                            className="inline-flex items-center gap-1 text-xs text-primary-700 bg-primary-50 px-2 py-0.5 rounded-full"
                          >
                            <Sparkles className="w-3 h-3" />
                            {f}
                          </span>
                        ))}
                    </div>
                  )}
                  <Link
                    href={`/produk#${product.slug?.current || ""}`}
                    className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700 group/link"
                  >
                    Detail Produk{" "}
                    <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="primary" size="lg" asChild>
            <Link href="/produk">
              Lihat Semua Produk <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
