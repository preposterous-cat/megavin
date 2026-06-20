'use client'

import Image from 'next/image'
import { Award, ExternalLink } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { SanityImage } from '@/components/ui/SanityImage'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'

const fallbackCertifications = [
  { _id: '1', name: 'SNI 01-3553-1996', issuer: 'Standar Nasional Indonesia', category: 'SNI', description: 'Air Minum Dalam Kemasan' },
  { _id: '2', name: 'Depkes DIP 249.1060.30003', issuer: 'Departemen Kesehatan RI', category: 'Kesehatan (Depkes/BPOM)', description: 'Izin edar dan standar kesehatan AMDK' },
]

interface CertificationBadgesProps {
  certifications?: any[]
}

export function CertificationBadges({ certifications }: CertificationBadgesProps) {
  const data = certifications?.length ? certifications : fallbackCertifications
  const categories = [...new Set(data.map((c: any) => c.category))]

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Full background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/cert-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/85 via-primary-800/80 to-secondary-900/85" />
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />
      </div>

      <Container size="lg" className="relative z-10">
        <AnimateOnScroll variant="fade-up" className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-1 rounded-full bg-red-500" />
          </div>
          <Badge variant="primary" size="md" className="mb-4">Sertifikasi</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Terjamin & Terpercaya
          </h2>
          <p className="text-white/80 text-lg">
            MegaVin telah tersertifikasi dan memenuhi standar nasional serta regulasi kesehatan yang berlaku.
          </p>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((cert: any, i: number) => (
            <AnimateOnScroll key={cert._id} variant="fade-up" delay={i * 100}>
              <Card className="hover:shadow-md transition-shadow bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-white/15 flex items-center justify-center">
                      {cert.logo ? (
                        <SanityImage source={cert.logo} alt={cert.name} width={40} height={40} />
                      ) : (
                        <Award className="w-6 h-6 text-red-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-white truncate">{cert.name}</h3>
                      <p className="text-xs text-white/60">{cert.issuer}</p>
                    </div>
                    <Badge variant="success" size="sm" className="shrink-0 bg-white/20 text-white">Aktif</Badge>
                  </div>
                  <p className="text-sm text-white/70">{cert.description}</p>
                  {cert.certificateNumber && (
                    <p className="text-xs text-white/50 mt-2 font-mono">No: {cert.certificateNumber}</p>
                  )}
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>
  )
}
