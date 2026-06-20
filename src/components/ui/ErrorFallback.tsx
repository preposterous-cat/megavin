"use client";

import { Container } from "./Container";
import { Button } from "./Button";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorFallbackProps {
  error?: Error;
  reset?: () => void;
  title?: string;
  message?: string;
}

export function ErrorFallback({
  reset,
  title = "Terjadi Kesalahan",
  message = "Maaf, terjadi kesalahan saat memuat halaman. Silakan coba lagi.",
}: ErrorFallbackProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Container size="sm">
        <div className="text-center py-16">
          <div className="w-20 h-20 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-10 h-10 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">{title}</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">{message}</p>
          {reset && (
            <Button
              variant="primary"
              size="lg"
              onClick={reset}
              className="gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Coba Lagi
            </Button>
          )}
        </div>
      </Container>
    </div>
  );
}
