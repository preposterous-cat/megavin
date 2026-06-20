'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { SanityImage } from '@/components/ui/SanityImage'
import { urlFor } from '@/lib/sanity/image'
import { useCompany } from '@/lib/company-context'

const navItems = [
  { label: 'Beranda', href: '/' },
  { label: 'Produk', href: '/produk' },
  { label: 'Galeri', href: '/galeri' },
  { label: 'Tentang Kami', href: '/tentang' },
  { label: 'Sertifikasi', href: '/sertifikasi' },
  { label: 'Pabrik', href: '/pabrik' },
  { label: 'Kontak', href: '/kontak' },
]

export function Header() {
  const { company } = useCompany()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const brandName = company?.brandName || 'MegaVin'

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100'
          : 'bg-transparent'
      )}
    >
      <nav className="relative" aria-label="Main navigation">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Link href="/" className="flex items-center gap-2" aria-label={`${brandName} - Beranda`}>
                {company?.logo ? (
                  <img
                    src={urlFor(company.logo).height(40).auto('format').url()}
                    alt={brandName}
                    className="h-10 w-auto"
                  />
                ) : (
                  <>
                    <img src="/favicon.svg" alt={brandName} className={cn('h-8 w-8', isScrolled ? '' : 'drop-shadow-sm')} />
                    <span className={cn('text-xl font-bold hidden sm:block', isScrolled ? 'text-gray-900' : 'text-white drop-shadow-sm')}>{brandName}</span>
                  </>
                )}
              </Link>
            </div>

            <div className="hidden md:flex md:items-center md:gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-sm font-medium transition-colors',
                    isScrolled ? 'text-gray-600 hover:text-primary-600' : 'text-white/90 hover:text-white drop-shadow-sm'
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Button variant={isScrolled ? 'primary' : 'outline'} size="sm" className={isScrolled ? '' : 'border-white/40 text-white hover:bg-white/10'} asChild>
                <Link href="/kontak">Hubungi Kami</Link>
              </Button>
            </div>

            <div className="flex md:hidden items-center gap-4">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={cn('p-2 rounded-lg transition-colors', isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white')} aria-expanded={isMobileMenuOpen} aria-controls="mobile-menu" aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}>
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            'md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-gray-100',
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-3 py-2 text-base font-medium text-gray-600 rounded-lg hover:bg-gray-100 hover:text-primary-600"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button variant="primary" className="w-full mt-2" asChild>
              <Link href="/kontak" onClick={() => setIsMobileMenuOpen(false)}>Hubungi Kami</Link>
            </Button>
          </div>
        </div>
      </nav>
    </header>
  )
}
