"use client";

import { ErrorFallback } from '@/components/ui/ErrorFallback'

export default function RootError({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <ErrorFallback
        error={error}
        reset={reset}
        title="Terjadi Kesalahan"
        message="Maaf, terjadi kesalahan. Silakan coba lagi."
      />
    </div>
  )
}
