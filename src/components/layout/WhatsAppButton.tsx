'use client'

import { MessageCircle } from 'lucide-react'
import { useCompany } from '@/lib/company-context'

export function WhatsAppButton() {
  const { waNumber } = useCompany()
  const waMessage = encodeURIComponent('Halo MegaVin, saya ingin bertanya tentang produk.')

  return (
    <a
      href={`https://wa.me/${waNumber}?text=${waMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-600 hover:shadow-xl transition-all duration-300 group animate-float-slow"
      aria-label="Chat WhatsApp"
    >
      <MessageCircle className="w-6 h-6 fill-white" />
      <span className="hidden sm:inline text-sm font-medium max-w-0 group-hover:max-w-[120px] overflow-hidden transition-all duration-300 whitespace-nowrap">
        Chat WhatsApp
      </span>
    </a>
  )
}
