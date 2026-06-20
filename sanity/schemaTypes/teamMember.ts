import { defineField, defineType } from 'sanity'

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Tim Manajemen & Kunci',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nama Lengkap',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'position',
      title: 'Jabatan',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'department',
      title: 'Departemen',
      type: 'string',
      options: {
        list: ['Direksi', 'Manajemen', 'Produksi', 'Quality Control', 'Marketing', 'HR & GA', 'Finance', 'Lainnya'],
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'photo',
      title: 'Foto Profil',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }],
    }),
    defineField({
      name: 'bio',
      title: 'Bio Singkat',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'linkedin',
      title: 'LinkedIn URL',
      type: 'url',
    }),
    defineField({
      name: 'order',
      title: 'Urutan Tampil',
      type: 'number',
      initialValue: 0,
    }),
    defineField({
      name: 'isActive',
      title: 'Aktif',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  orderings: [{ title: 'Urutan Manual', name: 'manual', by: [{ field: 'order', direction: 'asc' }] }],
})