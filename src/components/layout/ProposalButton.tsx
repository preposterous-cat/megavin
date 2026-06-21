'use client'

import { FileText } from 'lucide-react'

export function ProposalButton() {
  return (
    <a
      href="/proposal.html"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-red-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-red-700 hover:shadow-xl transition-all duration-300"
      aria-label="Lihat Proposal"
    >
      <FileText className="w-5 h-5" />
      <span className="text-sm font-medium whitespace-nowrap">Lihat Proposal</span>
    </a>
  )
}
