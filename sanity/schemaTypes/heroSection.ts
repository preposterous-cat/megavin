import { defineField, defineType } from 'sanity'

export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero Section (Beranda)',
  type: 'document',
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline Utama',
      type: 'string',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'subheadline',
      title: 'Sub-headline',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Gambar Background',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }],
    }),
    defineField({
      name: 'ctaPrimary',
      title: 'CTA Utama',
      type: 'object',
      fields: [
        { name: 'text', type: 'string', title: 'Teks Tombol', validation: (rule) => rule.required() },
        { name: 'href', type: 'string', title: 'Link Tujuan', validation: (rule) => rule.required() },
      ],
    }),
    defineField({
      name: 'ctaSecondary',
      title: 'CTA Sekunder',
      type: 'object',
      fields: [
        { name: 'text', type: 'string', title: 'Teks Tombol' },
        { name: 'href', type: 'string', title: 'Link Tujuan' },
      ],
    }),
    defineField({
      name: 'stats',
      title: 'Statistik Ringkas (Opsional)',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'value', type: 'string', title: 'Nilai (Contoh: 30+, 1994, 4)' },
          { name: 'label', type: 'string', title: 'Label (Contoh: Tahun Berdiri, Produk, Sertifikasi)' },
        ],
      }],
    }),
    defineField({
      name: 'isActive',
      title: 'Aktif (Hanya 1 yang aktif)',
      type: 'boolean',
      initialValue: true,
    }),
  ],
})