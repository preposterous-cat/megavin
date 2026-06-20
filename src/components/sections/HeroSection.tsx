"use client";

import Link from "next/link";
import Image from "next/image";
import { Droplet, Shield, Trees, Award } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const statsFallback = [
  { value: "1994", label: "Tahun Berdiri" },
  { value: "4", label: "Varian Produk" },
  { value: "5+", label: "Sertifikasi" },
  { value: "30+", label: "Tahun Pengalaman" },
];

interface HeroSectionProps {
  hero?: any;
}

export function HeroSection({ hero }: HeroSectionProps) {
  const headline =
    hero?.headline ||
    "Air Minum Dalam Kemasan Berkualitas untuk Keluarga Indonesia";
  const subheadline =
    hero?.subheadline ||
    "MegaVin diproduksi oleh PT Mars Lestari dengan standar higienis dan kualitas terbaik, menghadirkan kesegaran alami dari sumber terpercaya.";
  const stats = hero?.stats || statsFallback;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary-400/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-400/5 blur-3xl" />
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-5" />
      </div>

      <Container size="lg" className="relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll variant="fade-up" className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <Droplet className="w-4 h-4 text-secondary-300" />
              <span className="text-sm font-medium text-white/90">
                PT Mars Lestari (MegaVin)
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              {headline}
            </h1>

            <p className="text-lg text-white/80 leading-relaxed max-w-xl">
              {subheadline}
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                variant="primary"
                size="lg"
                className="bg-red-600 text-primary-100 hover:bg-gray-100 hover:text-primary-800 hover:border-red-600 shadow-lg border-white border-2"
              >
                <Link href="/produk">Lihat Produk</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10"
                asChild
              >
                <Link href="/tentang">Tentang Kami</Link>
              </Button>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll
            variant="scale-in"
            delay={200}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-[500px] h-[500px]">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-secondary-400/30 to-primary-500/30 animate-pulse-glow blur-3xl" />
              <div className="animate-float-slow relative flex items-center justify-center w-full h-full">
                <div className="text-center">
                  <Image
                    src="/images/Water-Drop.png"
                    alt="Water droplet"
                    width={400}
                    height={400}
                    className="mx-auto drop-shadow-2xl"
                    priority
                  />
                  {/* <p className="text-white/60 text-sm mt-6 font-medium tracking-widest uppercase">
                    MegaVin
                  </p> */}
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>

        <div className="mt-16 lg:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat: any, i: number) => (
            <AnimateOnScroll key={i} variant="fade-up" delay={i * 100}>
              <div className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-white/60 mt-1">{stat.label}</div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
