"use client";

import { ErrorFallback } from '@/components/ui/ErrorFallback'

export default function GalleryError({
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
        title="Gagal Memuat Galeri"
        message="Maaf, terjadi kesalahan saat memuat galeri media. Silakan coba lagi."
      />
    </div>
  )
}
