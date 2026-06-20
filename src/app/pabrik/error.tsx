"use client";

import { ErrorFallback } from '@/components/ui/ErrorFallback'

export default function PabrikError({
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
        title="Gagal Memuat Pabrik"
        message="Maaf, terjadi kesalahan saat memuat informasi pabrik dan fasilitas. Silakan coba lagi."
      />
    </div>
  )
}
