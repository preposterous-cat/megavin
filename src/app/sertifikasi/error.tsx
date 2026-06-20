"use client";

import { ErrorFallback } from '@/components/ui/ErrorFallback'

export default function SertifikasiError({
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
        title="Gagal Memuat Sertifikasi"
        message="Maaf, terjadi kesalahan saat memuat data sertifikasi. Silakan coba lagi."
      />
    </div>
  )
}
