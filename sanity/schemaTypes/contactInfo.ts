import { defineField, defineType } from 'sanity'

export const contactInfo = defineType({
  name: 'contactInfo',
  title: 'Informasi Kontak',
  type: 'document',
  fields: [
    defineField({
      name: 'label',
      title: 'Label (Contoh: Kantor Pusat, Pabrik, Sales, CS)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'address',
      title: 'Alamat Lengkap',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'phone',
      title: 'Nomor Telepon',
      type: 'string',
    }),
    defineField({
      name: 'whatsapp',
      title: 'Nomor WhatsApp',
      type: 'string',
      description: 'Format: 628xxxxxxxxxx (tanpa + atau 0)',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
    }),
    defineField({
      name: 'mapsUrl',
      title: 'Google Maps URL',
      type: 'url',
    }),
    defineField({
      name: 'businessHours',
      title: 'Jam Operasional',
      type: 'object',
      fields: [
        { name: 'weekdays', type: 'string', title: 'Senin - Jumat', initialValue: '08:00 - 17:00 WIB' },
        { name: 'saturday', type: 'string', title: 'Sabtu', initialValue: 'Tutup' },
        { name: 'sunday', type: 'string', title: 'Minggu', initialValue: 'Tutup' },
      ],
    }),
    defineField({
      name: 'icon',
      title: 'Icon (lucide name)',
      type: 'string',
      description: 'Contoh: map-pin, phone, mail, message-square',
      initialValue: 'map-pin',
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