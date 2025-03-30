// app/portfolio/page.tsx
import React from 'react';
import { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import TeamSection from '@/components/tentang-kami/TeamSection';
import WhyChooseUsSection from '@/components/home/WhyChooseUsSection';
import PortfolioShowcase from '@/components/home/PortfolioSection';
import PortfolioGallery from '@/components/portfolio/PortfolioGallery';
import CallToAction from '@/components/home/CallToAction';
import TestimonialsSection from '@/components/home/TestimonialsSection';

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
            <TestimonialsSection />
            <CallToAction />
        </main>
    )
}