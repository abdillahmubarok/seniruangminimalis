// app/layanan/[slug]/page.tsx
'use client'

import React from 'react'
import { useParams, notFound } from 'next/navigation'
import { services } from '@/components/services/ServiceFeatures'
import serviceData from '@/data/serviceData'
import ServiceHero from '@/components/services/ServiceHero'
import ServiceOverview from '@/components/services/ServiceOverview'
import ServiceGallery from '@/components/services/ServiceGallery'
import ServiceFeature from '@/components/services/ServiceFeature'
import ServiceFAQ from '@/components/services/ServiceFAQ'
// import ServicePackages from '@/components/services/ServicePackages'
import CallToActionSticky from '@/components/services/CallToActionSticky'

export default function ServiceDetailPage() {
    const { slug } = useParams()
    const serviceId = Array.isArray(slug) ? slug[0] : slug

    if (!serviceId) {
        notFound()
    }

    // Temukan layanan dasar dari ServiceFeatures
    const service = services.find(s => s.id === serviceId)

    // Temukan detail layanan dari serviceData
    const serviceDetail = serviceData[serviceId as keyof typeof serviceData]

    // Jika layanan tidak ditemukan, tampilkan halaman 404
    if (!service || !serviceDetail) {
        notFound()
    }

    return (
        <main>
            {/* Hero Section dengan background, breadcrumb dan judul */}
            <ServiceHero
                title={service.title}
                description={service.description}
                backgroundImage="/images/hero/modern-house-bright-interior.jpg" // Bisa ditambahkan properti backgroundImage di serviceData jika diperlukan
            />

            {/* Content Section */}
            <section className="py-16 md:py-24 px-4 lg:px-0">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Content Column */}
                        <div className="lg:col-span-8">
                            {/* Overview Section */}
                            <ServiceOverview
                                image={serviceDetail.overviewImage}
                                content={serviceDetail.overviewContent}
                            />

                            {/* Gallery Section - Ditambahkan sebelum Features */}
                            <ServiceGallery images={serviceDetail.gallery} />

                            {/* Features Section */}
                            <ServiceFeature features={serviceDetail.features} />

                            {/* FAQ Section */}
                            <ServiceFAQ faqs={serviceDetail.faqs} />
                        </div>

                        {/* Sidebar Column */}
                        <div className="lg:col-span-4">
                            {/* Packages */}
                            {/* <ServicePackages packages={serviceDetail.packages} /> */}

                            {/* Sticky CTA */}
                            <div className="hidden lg:block mt-8 sticky top-24">
                                <CallToActionSticky />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}