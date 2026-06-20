"use client";

import Image from "next/image";
import { urlFor } from "@/lib/sanity/image";
import { cn } from "@/lib/utils";

interface SanityImageProps {
  source: any;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
}

export function SanityImage({
  source,
  alt = "",
  width,
  height,
  className,
  fill = false,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  objectFit = "contain", // "contain" memastikan seluruh gambar terlihat tanpa terpotong
}: SanityImageProps) {
  // if (!source?.asset?._ref) {
  //   return (
  //     <div
  //       className={cn(
  //         "bg-gray-100 flex items-center justify-center",
  //         fill ? "w-full h-full absolute inset-0" : "", // Sesuaikan jika dalam mode fill
  //         className,
  //       )}
  //       style={!fill ? { width, height } : undefined}
  //     >
  //       <span className="text-gray-400 text-sm">Gambar tidak tersedia</span>
  //     </div>
  //   );
  // }

  // 1. Perbaikan URL Builder Sanity
  let imageBuilder = urlFor(source).auto("format").fit("max"); // fit("max") mencegah Sanity melakukan cropping

  if (width) imageBuilder = imageBuilder.width(width);
  if (height) imageBuilder = imageBuilder.height(height);

  // Jika tidak ada width/height dan tidak mode fill, beri fallback resolusi
  if (!width && !height && !fill) {
    imageBuilder = imageBuilder.width(800).height(600);
  }

  const url = imageBuilder.url();

  // 2. Perbaikan saat mode Fill
  if (fill) {
    return (
      <div
        // Hapus style={{ width, height }} agar div ini bisa mengikuti w-full h-full dari parent-nya.
        // Gunakan w-full h-full secara default untuk memastikan dia mengisi container parent.
        className={cn("relative overflow-hidden w-full h-full", className)}
      >
        <Image
          src={url}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="transition-transform duration-300 hover:scale-105"
          style={{ objectFit }}
        />
      </div>
    );
  }

  // 3. Render Normal (Tanpa Fill)
  return (
    <Image
      src={url}
      alt={alt}
      width={width || 800}
      height={height || 600}
      className={cn(
        "transition-transform duration-300 hover:scale-105",
        className,
      )}
      style={{ objectFit }}
      priority={priority}
      sizes={sizes}
    />
  );
}
