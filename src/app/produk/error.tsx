"use client";

import { ErrorFallback } from '@/components/ui/ErrorFallback'

export default function ProdukError({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div className="pt-28">
      <ErrorFallback
        error={error}
        reset={reset}
        title="Gagal Memuat Produk"
        message="Maaf, terjadi kesalahan saat memuat daftar produk. Silakan coba lagi."
      />
    </div>
  )
}
