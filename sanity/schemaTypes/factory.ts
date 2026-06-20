import { defineField, defineType } from 'sanity'

export const factory = defineType({
  name: 'factory',
  title: 'Informasi Pabrik & Fasilitas',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nama Pabrik/Lokasi',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'address',
      title: 'Alamat Lengkap',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'city',
      title: 'Kota/Kabupaten',
      type: 'string',
    }),
    defineField({
      name: 'province',
      title: 'Provinsi',
      type: 'string',
    }),
    defineField({
      name: 'postalCode',
      title: 'Kode Pos',
      type: 'string',
    }),
    defineField({
      name: 'phone',
      title: 'Telepon',
      type: 'string',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
    }),
    defineField({
      name: 'mapsUrl',
      title: 'Google Maps URL / Embed URL',
      type: 'url',
    }),
    defineField({
      name: 'coordinates',
      title: 'Koordinat GPS',
      type: 'object',
      fields: [
        { name: 'lat', type: 'number', title: 'Latitude' },
        { name: 'lng', type: 'number', title: 'Longitude' },
      ],
    }),
    defineField({
      name: 'images',
      title: 'Foto Pabrik/Fasilitas',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }, { name: 'caption', type: 'string', title: 'Caption' }] }],
    }),
    defineField({
      name: 'facilities',
      title: 'Fasilitas & Teknologi',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'capacity',
      title: 'Kapasitas Produksi',
      type: 'string',
      description: 'Contoh: 50.000 botol/hari',
    }),
    defineField({
      name: 'isHeadOffice',
      title: 'Kantor Pusat',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isActive',
      title: 'Aktif',
      type: 'boolean',
      initialValue: true,
    }),
  ],
})