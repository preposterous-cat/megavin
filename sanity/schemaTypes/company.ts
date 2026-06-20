import { defineField, defineType } from 'sanity'

export const company = defineType({
  name: 'company',
  title: 'Informasi Perusahaan',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nama Perusahaan',
      type: 'string',
      initialValue: 'PT Mars Lestari',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'brandName',
      title: 'Nama Merek (Brand)',
      type: 'string',
      initialValue: 'MegaVin',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline / Slogan',
      type: 'string',
      initialValue: 'Air Minum Dalam Kemasan Berkualitas',
    }),
    defineField({
      name: 'logo',
      title: 'Logo Perusahaan',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }],
    }),
    defineField({
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'establishedYear',
      title: 'Tahun Berdiri',
      type: 'number',
      initialValue: 1994,
    }),
    defineField({
      name: 'description',
      title: 'Deskripsi Perusahaan',
      type: 'text',
      rows: 5,
      initialValue: 'PT Mars Lestari adalah produsen Air Minum Dalam Kemasan (AMDK) bermerek MegaVin yang berlokasi di Banyuasin, Sumatera Selatan. Dengan standar produksi higienis dan sertifikasi SNI serta Depkes, MegaVin hadir sebagai solusi air minum berkualitas untuk keluarga Indonesia.',
    }),
    defineField({
      name: 'vision',
      title: 'Visi',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'mission',
      title: 'Misi',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'values',
      title: 'Nilai-Nilai Inti (Core Values)',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', type: 'string', title: 'Judul' },
          { name: 'description', type: 'text', title: 'Deskripsi', rows: 2 },
          { name: 'icon', type: 'string', title: 'Nama Icon (lucide)', description: 'Contoh: shield, droplet, leaf, award' },
        ],
      }],
    }),
  ],
})