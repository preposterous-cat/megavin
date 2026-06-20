import { defineField, defineType } from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Produk MegaVin',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nama Produk',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'string',
      options: {
        list: ['Cup', 'Botol', 'Galon'],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'volume',
      title: 'Volume',
      type: 'string',
      description: 'Contoh: 240 ml, 600 ml, 1500 ml, 19 Liter',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'volumeMl',
      title: 'Volume (ml) untuk sorting',
      type: 'number',
      description: 'Volume dalam ml (19000 untuk 19L)',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'packSize',
      title: 'Ukuran Kemasan (per dus/karton)',
      type: 'string',
      description: 'Contoh: 48 pcs, 24 pcs, 12 pcs, 1 unit',
    }),
    defineField({
      name: 'sku',
      title: 'SKU / Barcode',
      type: 'string',
    }),
    defineField({
      name: 'mainImage',
      title: 'Gambar Utama Produk',
      type: 'image',
      options: { hotspot: true },
      fields: [
        { name: 'alt', type: 'string', title: 'Alt Text' },
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Galeri Gambar',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }] }],
    }),
    defineField({
      name: 'description',
      title: 'Deskripsi Produk',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'features',
      title: 'Keunggulan Produk',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'priceRange',
      title: 'Range Harga (Opsional)',
      type: 'string',
      description: 'Contoh: Rp 1.000 - Rp 2.000 per unit',
    }),
    defineField({
      name: 'isActive',
      title: 'Aktif Ditampilkan',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'order',
      title: 'Urutan Tampil',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    { title: 'Volume (Kecil ke Besar)', name: 'volumeAsc', by: [{ field: 'volumeMl', direction: 'asc' }] },
    { title: 'Urutan Manual', name: 'manual', by: [{ field: 'order', direction: 'asc' }] },
  ],
})