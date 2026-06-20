"use client";

import { ErrorFallback } from '@/components/ui/ErrorFallback'

export default function ProductDetailError({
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
        message="Maaf, terjadi kesalahan saat memuat detail produk. Silakan coba lagi."
      />
    </div>
  )
}
