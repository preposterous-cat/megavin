import { defineField, defineType } from 'sanity'

export const certification = defineType({
  name: 'certification',
  title: 'Sertifikasi & Penghargaan',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nama Sertifikasi',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'issuer',
      title: 'Penerbit Sertifikat',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'certificateNumber',
      title: 'Nomor Sertifikat',
      type: 'string',
    }),
    defineField({
      name: 'logo',
      title: 'Logo/Badge Sertifikasi',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }],
    }),
    defineField({
      name: 'validFrom',
      title: 'Tanggal Berlaku Mulai',
      type: 'date',
    }),
    defineField({
      name: 'validUntil',
      title: 'Tanggal Berlaku Hingga',
      type: 'date',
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
        list: ['Kesehatan (Depkes/BPOM)', 'SNI', 'Halal (MUI/BPJPH)', 'HACCP/ISO', 'Lainnya'],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'isActive',
      title: 'Masih Berlaku',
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
  orderings: [{ title: 'Urutan Manual', name: 'manual', by: [{ field: 'order', direction: 'asc' }] }],
})