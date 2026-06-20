"use client";

import { useState, useMemo } from "react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { SanityImage } from "@/components/ui/SanityImage";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Lightbox } from "@/components/ui/Lightbox";
import { Pagination } from "@/components/ui/Pagination";
import { ImageIcon } from "lucide-react";

const PAGE_SIZE = 10;
const categories = ["Semua", "Produksi", "Produk", "Pabrik", "Tim", "Penghargaan", "Kegiatan", "Lainnya"];

interface GalleryItem {
  _id: string;
  title: string;
  image?: any;
  description?: string;
  category?: string;
  date?: string;
}

export function GaleriClient({ items: initialItems }: { items: GalleryItem[] }) {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [page, setPage] = useState(1);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = activeCategory === "Semua"
    ? initialItems
    : initialItems.filter((item) => item.category === activeCategory);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
  };

  return (
    <>
      <section className="py-16 lg:py-24 bg-gray-50">
        <Container size="lg">
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-primary-600 text-white shadow-md"
                    : "bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600 border border-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginated.map((item, i) => (
              <AnimateOnScroll key={item._id} variant="fade-up" delay={i * 50}>
                <button
                  onClick={() => setLightboxItem(item)}
                  className="group block w-full rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden text-left"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                    {item.image ? (
                      <SanityImage source={item.image} alt={item.title} fill className="group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50">
                        <div className="text-center">
                          <ImageIcon className="w-14 h-14 text-primary-300 mx-auto mb-2" />
                          <p className="text-sm text-primary-400">{item.category || 'Galeri'}</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="primary" size="sm">{item.category || "Lainnya"}</Badge>
                      {item.date && <span className="text-xs text-gray-400">{item.date}</span>}
                    </div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    {item.description && (
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{item.description}</p>
                    )}
                  </div>
                </button>
              </AnimateOnScroll>
            ))}
          </div>

          <Pagination currentPage={page} totalPages={totalPages} totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setPage} />

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500">Tidak ada media di kategori ini.</p>
            </div>
          )}
        </Container>
      </section>

      {lightboxItem && (
        <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
      )}
    </>
  );
}
