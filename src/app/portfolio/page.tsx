// app/portfolio/page.tsx
import React from 'react';
import { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import TeamSection from '@/components/tentang-kami/TeamSection';
import WhyChooseUsSection from '@/components/home/WhyChooseUsSection';
import CTASection from '@/components/ui/CTASection';
import PortfolioShowcase from '@/components/home/PortfolioSection';
import PortfolioGallery from '@/components/portfolio/PortfolioGallery';
import ClientLogos from '@/components/portfolio/ClientLogos';

export const metadata: Metadata = {
    title: 'Portfolio | SENI RUANG MINIMALIS PEKALONGAN',
    description: 'Lihat hasil karya terbaik kami dalam proyek desain interior, plafon, kitchen set, dan berbagai layanan interior lainnya.',
}

export default function PortfolioPage() {
    return (
        <main>
            <PageHeader
                title="Portofolio"
                description="Mengenal hasil karya kami di SENI RUANG MINIMALIS PEKALONGAN, spesialis desain interior dan konstruksi yang berkomitmen menghadirkan karya seni minimalis yang fungsional dan estetik."
                backgroundImage="/images/pages/portfolio-page.jpg"
            />
            <PortfolioShowcase />
            <PortfolioGallery />
            <TeamSection />
            <WhyChooseUsSection />
            <CTASection
                title="Siap Mengubah Ruangan Anda?"
                subtitle="KONSULTASI DESAIN"
                description="Konsultasikan kebutuhan interior Anda dengan tim profesional kami. Kami siap memberikan solusi terbaik untuk ruangan impian Anda."
                primaryButtonText="Konsultasi Sekarang"
                backgroundImage="/images/pages/portfolio-page.jpg"
            />
            <ClientLogos />
        </main>
    )
}