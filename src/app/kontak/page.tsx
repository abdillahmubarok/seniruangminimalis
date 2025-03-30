// app/kontak/page.tsx
import React from 'react'
import { Metadata } from 'next'
import PageHeader from '@/components/ui/PageHeader'
import ContactForm from '@/components/kontak/ContactForm'
import ContactMap from '@/components/kontak/ContactMap'

export const metadata: Metadata = {
    title: 'Hubungi Kami | SENI RUANG MINIMALIS PEKALONGAN',
    description: 'Hubungi kami untuk konsultasi gratis atau permintaan penawaran. Kami siap membantu mewujudkan ruangan impian Anda.',
}

export default function KontakPage() {
    return (
        <main>
            <PageHeader
                title="Hubungi Kami"
                description=""
                backgroundImage="/images/pages/kontak-page.jpg"
            />

            <ContactForm />

            <ContactMap />
        </main>
    )
}