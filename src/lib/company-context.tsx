'use client'

import { createContext, useContext, ReactNode } from 'react'

interface ContactInfo {
  label?: string
  address?: string
  phone?: string
  whatsapp?: string
  email?: string
  mapsUrl?: string
  businessHours?: { weekdays?: string; saturday?: string; sunday?: string }
}

interface CompanyInfo {
  name?: string
  brandName?: string
  tagline?: string
  logo?: any
  favicon?: any
  establishedYear?: number
  description?: string
}

interface CompanyContextType {
  company: CompanyInfo
  contactInfo: ContactInfo[]
  waNumber: string
  phoneNumber: string
}

const CompanyContext = createContext<CompanyContextType>({
  company: {},
  contactInfo: [],
  waNumber: '628117848033',
  phoneNumber: '0811-7848-033',
})

export function CompanyProvider({
  company,
  contactInfo,
  children,
}: {
  company: CompanyInfo
  contactInfo: ContactInfo[]
  children: ReactNode
}) {
  const waContact = contactInfo.find(c => c.whatsapp)
  const phoneContact = contactInfo.find(c => c.phone)

  const waNumber = waContact?.whatsapp || '628117848033'
  const phoneNumber = phoneContact?.phone || '0811-7848-033'

  return (
    <CompanyContext.Provider value={{ company, contactInfo, waNumber, phoneNumber }}>
      {children}
    </CompanyContext.Provider>
  )
}

export function useCompany() {
  return useContext(CompanyContext)
}
