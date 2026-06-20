'use client'

import { useActionState } from 'react'
import { Container } from '@/components/ui/Container'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { MapEmbed } from '@/components/ui/MapEmbed'
import { submitContactForm } from './actions'
import { MapPin, Phone, Clock, Send, CheckCircle, MessageSquare, AlertCircle, Loader2 } from 'lucide-react'

interface ContactInfo {
  label?: string
  address?: string
  phone?: string
  whatsapp?: string
  email?: string
  mapsUrl?: string
  businessHours?: { weekdays?: string; saturday?: string; sunday?: string }
}

interface KontakClientProps {
  banyuasin: ContactInfo | null
  palembang: ContactInfo | null
}

const fallback: { banyuasin: ContactInfo; palembang: ContactInfo; hours: { weekdays: string; saturday: string; sunday: string } } = {
  banyuasin: { label: 'Kantor Pusat & Pabrik', address: 'RT 029, RW 007, Banyuasin, Sumatera Selatan 30961', phone: '0811-7848-033', whatsapp: '628117848033' },
  palembang: { label: 'Kantor Pemasaran Palembang', address: 'JL. Residen Abdul Rozak No. 7, Palembang 30114' },
  hours: { weekdays: '08:00 - 17:00 WIB', saturday: 'Tutup', sunday: 'Tutup' },
}

export function KontakClient({ banyuasin, palembang }: KontakClientProps) {
  const [state, formAction, isPending] = useActionState(submitContactForm, null)
  const office = banyuasin || fallback.banyuasin
  const marketing = palembang || fallback.palembang

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <Container size="lg">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{office.label || 'Kantor Pusat & Pabrik'}</h3>
                  <p className="text-sm text-gray-600 mt-1">{office.address}</p>
                  {office.phone && <p className="text-sm text-gray-500 mt-1">{office.phone}</p>}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{marketing.label || 'Kantor Pemasaran Palembang'}</h3>
                  <p className="text-sm text-gray-600 mt-1">{marketing.address}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Telepon / WhatsApp</h3>
                  <p className="text-sm text-gray-600 mt-1">{office.phone || '0811-7848-033'}</p>
                  <Button variant="primary" size="sm" className="mt-2" asChild>
                    <a href={`https://wa.me/${(office.whatsapp || '628117848033').replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
                      <MessageSquare className="w-4 h-4" />
                      Chat WhatsApp
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Jam Operasional</h3>
                  <div className="text-sm text-gray-600 mt-1 space-y-1">
                    <p>Senin - Jumat: {office.businessHours?.weekdays || fallback.hours.weekdays}</p>
                    <p>Sabtu: {office.businessHours?.saturday || fallback.hours.saturday}</p>
                    <p>Minggu: {office.businessHours?.sunday || fallback.hours.sunday}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="p-8">
              {state?.success ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Pesan Terkirim!</h3>
                  <p className="text-gray-600">Terima kasih, tim MegaVin akan menghubungi Anda segera.</p>
                  <Button variant="outline" className="mt-6" onClick={() => window.location.reload()}>
                    Kirim Pesan Lagi
                  </Button>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Kirim Pesan</h3>
                  <form action={formAction} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap *</label>
                      <input type="text" id="name" name="name" required className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors text-sm" placeholder="Nama Anda" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input type="email" id="email" name="email" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors text-sm" placeholder="email@example.com" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Nomor Telepon/WA *</label>
                      <input type="tel" id="phone" name="phone" required className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors text-sm" placeholder="08xxxxxxxxxx" />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subjek</label>
                      <select id="subject" name="subject" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors text-sm bg-white">
                        <option value="">Pilih subjek</option>
                        <option value="Informasi Produk">Informasi Produk</option>
                        <option value="Distribusi / Agen">Distribusi / Agen</option>
                        <option value="Pemesanan">Pemesanan</option>
                        <option value="Kerja Sama">Kerja Sama</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Pesan *</label>
                      <textarea id="message" name="message" required rows={4} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors text-sm resize-none" placeholder="Tulis pesan Anda..." />
                    </div>

                    {state?.error && (
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 text-red-700 text-sm">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        {state.error}
                      </div>
                    )}

                    <Button type="submit" variant="primary" className="w-full" disabled={isPending}>
                      {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      {isPending ? "Mengirim..." : "Kirim Pesan"}
                    </Button>
                  </form>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="rounded-xl overflow-hidden shadow-md">
            <MapEmbed query={office.address || 'Banyuasin Sumatera Selatan'} title={office.label || 'Pabrik Banyuasin'} height={280} className="rounded-none" />
            <div className="p-4 bg-white border-t border-gray-100">
              <p className="text-sm font-medium text-gray-900">{office.label || 'Pabrik & Kantor Pusat Banyuasin'}</p>
              <p className="text-xs text-gray-500">{office.address}</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-md">
            <MapEmbed query={marketing.address || 'Palembang'} title={marketing.label || 'Kantor Pemasaran Palembang'} height={280} className="rounded-none" />
            <div className="p-4 bg-white border-t border-gray-100">
              <p className="text-sm font-medium text-gray-900">{marketing.label || 'Kantor Pemasaran Palembang'}</p>
              <p className="text-xs text-gray-500">{marketing.address}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
