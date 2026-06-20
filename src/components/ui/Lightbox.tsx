"use client";

import { useEffect, useCallback } from "react";
import { X } from "lucide-react";
import { SanityImage } from "./SanityImage";
import { Badge } from "./Badge";

interface GalleryItem {
  _id: string;
  title: string;
  image?: any;
  description?: string;
  category?: string;
  date?: string;
}

interface LightboxProps {
  item: GalleryItem;
  onClose: () => void;
}

export function Lightbox({ item, onClose }: LightboxProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white/70 hover:text-white transition-colors"
          aria-label="Tutup"
        >
          <X className="w-8 h-8" />
        </button>

        <div className="relative flex-1 rounded-t-2xl overflow-hidden bg-black/40">
          {item.image ? (
            <SanityImage
              source={item.image}
              alt={item.title}
              fill
              className="object-contain"
              sizes="(max-width: 1280px) 100vw, 80vw"
            />
          ) : (
            <div className="w-full h-80 flex items-center justify-center text-white/40">
              Gambar tidak tersedia
            </div>
          )}
        </div>

        <div className="bg-white rounded-b-2xl p-5">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="primary" size="sm">{item.category || "Lainnya"}</Badge>
            {item.date && <span className="text-xs text-gray-400">{item.date}</span>}
          </div>
          <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
          {item.description && (
            <p className="text-sm text-gray-600 mt-1">{item.description}</p>
          )}
        </div>
      </div>
    </div>
  );
}
