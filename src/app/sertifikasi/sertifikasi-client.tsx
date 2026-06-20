"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SanityImage } from "@/components/ui/SanityImage";
import { Pagination } from "@/components/ui/Pagination";
import { Award, Shield, CheckCircle, FileText } from "lucide-react";

const PAGE_SIZE = 10;
const iconMap: Record<string, any> = { Shield, Award };

interface CertItem {
  name: string;
  issuer: string;
  description?: string;
  desc?: string;
  category: string;
  active?: boolean;
  logo?: any;
}

export function SertifikasiClient({ items: initialItems }: { items: CertItem[] }) {
  const [page, setPage] = useState(1);
  const items = initialItems;

  const totalPages = Math.ceil(items.length / PAGE_SIZE);
  const paginated = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.map((cert: CertItem, i: number) => (
            <Card key={i} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-xl bg-primary-100 flex items-center justify-center mb-4">
                  {cert.logo ? (
                    <SanityImage source={cert.logo} alt={cert.name} width={36} height={36} />
                  ) : (
                    <Award className="w-7 h-7 text-primary-600" />
                  )}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                  {(cert.active !== false) && <CheckCircle className="w-4 h-4 text-green-500" />}
                </div>
                <p className="text-sm text-gray-500 mb-1">{cert.issuer}</p>
                <p className="text-sm text-gray-600">{cert.description || cert.desc}</p>
                <Badge variant={cert.category === 'SNI' ? 'primary' : 'success'} size="sm" className="mt-3">{cert.category}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        <Pagination currentPage={page} totalPages={totalPages} totalItems={items.length} pageSize={PAGE_SIZE} onPageChange={setPage} />

        <div className="mt-16 max-w-3xl mx-auto">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <FileText className="w-8 h-8 text-primary-600 shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Komitmen Mutu</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    PT Mars Lestari senantiasa menjaga konsistensi kualitas produk dengan menerapkan sistem 
                    pengawasan mutu yang ketat di setiap tahap produksi, mulai dari pemilihan sumber air baku, 
                    proses filtrasi, hingga pengemasan akhir. Seluruh proses sesuai dengan standar nasional 
                    dan regulasi pemerintah yang berlaku.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
