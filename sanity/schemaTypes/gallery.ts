import { defineType, defineField } from 'sanity'

export const gallery = defineType({
  name: 'gallery',
  title: 'Galeri Media',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Judul',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Gambar',
      type: 'image',
      options: { hotspot: true },
      fields: [
        { name: 'alt', type: 'string', title: 'Alt Text' },
      ],
    }),
    defineField({
      name: 'description',
      title: 'Deskripsi',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'string',
      options: {
        list: [
          { title: 'Produksi', value: 'Produksi' },
          { title: 'Produk', value: 'Produk' },
          { title: 'Pabrik & Fasilitas', value: 'Pabrik' },
          { title: 'Tim', value: 'Tim' },
          { title: 'Penghargaan', value: 'Penghargaan' },
          { title: 'Kegiatan', value: 'Kegiatan' },
          { title: 'Lainnya', value: 'Lainnya' },
        ],
      },
    }),
    defineField({
      name: 'date',
      title: 'Tanggal',
      type: 'date',
    }),
    defineField({
      name: 'isActive',
      title: 'Aktif',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'order',
      title: 'Urutan',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    { name: 'order', title: 'Urutan', by: [{ field: 'order', direction: 'asc' }] },
    { name: 'date', title: 'Tanggal Terbaru', by: [{ field: 'date', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', media: 'image', subtitle: 'category' },
  },
})
