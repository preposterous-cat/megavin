"use client";

interface MapEmbedProps {
  query: string;
  title?: string;
  className?: string;
  height?: number;
}

export function MapEmbed({ query, title = "Lokasi", className = "", height = 320 }: MapEmbedProps) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className={`overflow-hidden rounded-xl ${className}`}>
      <iframe
        src={src}
        title={title}
        width="100%"
        height={height}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="border-0"
      />
    </div>
  );
}
