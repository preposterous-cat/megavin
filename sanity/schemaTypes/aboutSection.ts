import { defineField, defineType } from 'sanity'

export const aboutSection = defineType({
  name: 'aboutSection',
  title: 'About Section (Tentang Kami)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Judul Section',
      type: 'string',
      initialValue: 'Tentang PT Mars Lestari (MegaVin)',
    }),
    defineField({
      name: 'subtitle',
      title: 'Sub-judul',
      type: 'string',
    }),
    defineField({
      name: 'content',
      title: 'Konten Utama',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }, { name: 'caption', type: 'string', title: 'Caption' }],
        },
      ],
    }),
    defineField({
      name: 'highlights',
      title: 'Highlight Poin-Poin Utama',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'icon', type: 'string', title: 'Icon (lucide)', description: 'Contoh: award, shield, droplet, leaf, truck, users' },
          { name: 'title', type: 'string', title: 'Judul' },
          { name: 'description', type: 'text', title: 'Deskripsi', rows: 2 },
        ],
      }],
    }),
    defineField({
      name: 'image',
      title: 'Gambar Pendamping',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }, { name: 'caption', type: 'string', title: 'Caption' }],
    }),
    defineField({
      name: 'isActive',
      title: 'Aktif',
      type: 'boolean',
      initialValue: true,
    }),
  ],
})