import { defineField, defineType } from 'sanity'

export const milestone = defineType({
  name: 'milestone',
  title: 'Milestone / Sejarah Perusahaan',
  type: 'document',
  fields: [
    defineField({
      name: 'year',
      title: 'Tahun',
      type: 'number',
      validation: (rule) => rule.required().min(1990).max(2030),
    }),
    defineField({
      name: 'title',
      title: 'Judul Milestone',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Deskripsi',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'image',
      title: 'Gambar (Opsional)',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }],
    }),
    defineField({
      name: 'type',
      title: 'Tipe',
      type: 'string',
      options: {
        list: ['Pendirian', 'Sertifikasi', 'Ekspansi', 'Produk Baru', 'Penghargaan', 'Lainnya'],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'isActive',
      title: 'Ditampilkan',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  orderings: [{ title: 'Tahun (Terbaru)', name: 'yearDesc', by: [{ field: 'year', direction: 'desc' }] }],
})