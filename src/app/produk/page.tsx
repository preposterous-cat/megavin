import type { Metadata } from 'next'
import { getProducts } from '@/lib/sanity/api'
import { ProdukPageClient } from './produk-client'

export const metadata: Metadata = {
  title: "Produk",
  description: "MegaVin hadir dalam 5 varian kemasan: Mini 120ml, Cup 240ml, Botol 600ml, Botol 1500ml, dan Galon 19L. Air minum berkualitas dari Sumatera Selatan.",
  openGraph: {
    title: "Produk MegaVin",
    description: "Pilihan lengkap AMDK MegaVin — dari kemasan mini hingga galon.",
  },
}

export default async function ProdukPage() {
  const products = await getProducts()
  return <ProdukPageClient products={products} />
}
