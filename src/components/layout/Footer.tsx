'use client'

import Link from 'next/link'
import { Droplet, MapPin, Phone, Mail, ChevronRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { urlFor } from '@/lib/sanity/image'
import { useCompany } from '@/lib/company-context'

interface ContactInfo {
  label?: string
  address?: string
  phone?: string
  email?: string
}

interface FooterProps {
  contactInfo?: ContactInfo[]
}

const fallbackContact = {
  address: 'JL. Residen Abdul Rozak No. 7, Palembang, Sumatera Selatan 30114',
  phone: '0811-7848-033',
  email: 'info@megavin.co.id',
}

const footerLinks = {
  perusahaan: [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang Kami', href: '/tentang' },
    { label: 'Pabrik & Fasilitas', href: '/pabrik' },
    { label: 'Sertifikasi', href: '/sertifikasi' },
    { label: 'Kontak', href: '/kontak' },
  ],
  produk: [
    { label: 'MegaVin Cup 240 ml', href: '/produk' },
    { label: 'MegaVin Botol 600 ml', href: '/produk' },
    { label: 'MegaVin Botol 1500 ml', href: '/produk' },
    { label: 'MegaVin Galon 19 L', href: '/produk' },
  ],
}

export function Footer({ contactInfo }: FooterProps) {
  const { company } = useCompany()
  const contact = contactInfo?.length
    ? {
        address: contactInfo.find(c => c.address)?.address || fallbackContact.address,
        phone: contactInfo.find(c => c.phone)?.phone || fallbackContact.phone,
        email: contactInfo.find(c => c.email)?.email || fallbackContact.email,
      }
    : fallbackContact

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <Container size="lg" className="py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              {company?.logo ? (
                <img
                  src={urlFor(company.logo).height(40).auto('format').url()}
                  alt={company.brandName || 'MegaVin'}
                  className="h-10 w-auto"
                />
              ) : (
                <>
                  <Droplet className="h-8 w-8 text-primary-400" />
                  <span className="text-xl font-bold text-white">MegaVin</span>
                </>
              )}
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Air Minum Dalam Kemasan berkualitas dari PT Mars Lestari. Terpercaya sejak 1994, menghadirkan kesegaran alami untuk keluarga Indonesia.
            </p>
            <div className="flex gap-3 pt-2">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gray-800 text-gray-400 hover:bg-primary-600 hover:text-white transition-colors cursor-pointer">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              </span>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gray-800 text-gray-400 hover:bg-primary-600 hover:text-white transition-colors cursor-pointer">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </span>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gray-800 text-gray-400 hover:bg-primary-600 hover:text-white transition-colors cursor-pointer">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.441 16.892c-2.102.144-6.784.144-8.883 0-1.276-.088-1.428-.86-1.438-3.892-.01-3.032.16-3.804 1.438-3.892 2.099-.144 6.782-.144 8.883 0 1.277.088 1.429.86 1.438 3.892.01 3.032-.161 3.804-1.438 3.892zM10 9.5l5 3-5 3v-6z"/></svg>
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Perusahaan</h3>
            <ul className="space-y-2.5">
              {footerLinks.perusahaan.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-primary-400 transition-colors inline-flex items-center gap-1">
                    <ChevronRight className="w-3 h-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Produk</h3>
            <ul className="space-y-2.5">
              {footerLinks.produk.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-primary-400 transition-colors inline-flex items-center gap-1">
                    <ChevronRight className="w-3 h-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary-400 mt-0.5 shrink-0" />
                <span className="text-sm text-gray-400">{contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary-400 shrink-0" />
                <span className="text-sm text-gray-400">{contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary-400 shrink-0" />
                <span className="text-sm text-gray-400">{contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} PT Mars Lestari (MegaVin). All rights reserved.
            </p>
            <p className="text-xs text-gray-500">
              Air Minum Dalam Kemasan Berkualitas untuk Indonesia
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
