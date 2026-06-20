"use client";

import { ErrorFallback } from '@/components/ui/ErrorFallback'

export default function TentangError({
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
        title="Gagal Memuat Halaman"
        message="Maaf, terjadi kesalahan saat memuat halaman Tentang Kami. Silakan coba lagi."
      />
    </div>
  )
}
