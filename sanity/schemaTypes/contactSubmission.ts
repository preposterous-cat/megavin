import { defineType, defineField } from 'sanity'

export const contactSubmission = defineType({
  name: 'contactSubmission',
  title: 'Pesan Masuk',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Nama Lengkap', type: 'string' }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'phone', title: 'No. Telepon/WA', type: 'string' }),
    defineField({ name: 'subject', title: 'Subjek', type: 'string' }),
    defineField({ name: 'message', title: 'Pesan', type: 'text' }),
    defineField({ name: 'createdAt', title: 'Dikirim Pada', type: 'datetime', readOnly: true }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'subject' },
  },
})
