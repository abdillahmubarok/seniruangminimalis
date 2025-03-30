'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

// Gallery item type
interface GalleryItem {
    id: string
    image: string
    category: string
    title: string
    videoUrl?: string
}

// Sample gallery data
const galleryItems: GalleryItem[] = [
    {
        id: 'kitchen-1',
        image: '/images/section/porto/kitchen.jpg',
        category: 'Kitchen Set',
        title: 'Kitchen Set Minimalis Modern',
        videoUrl: ''
    },
    {
        id: 'plafon',
        image: '/images/section/porto/plafon.jpg',
        category: 'Interior',
        title: 'Plafon gypsum yang modern',
        videoUrl: ''
    },
    {
        id: 'partisi',
        image: '/images/section/porto/partisi-7.jpg',
        category: 'Interior',
        title: 'Partisi Penyekat Ruang',
        videoUrl: ''
    },
    {
        id: 'studio-1',
        image: '/images/section/porto/bg-studio-live-1.jpg',
        category: 'Interior',
        title: 'Background Studio Live',
        videoUrl: ''
    },
    {
        id: 'kanopi',
        image: '/images/section/porto/kanopi-8.jpg',
        category: 'Kanopi',
        title: 'Kanopi Yang Nyaman',
        videoUrl: ''
    },
    {
        id: 'wall-moulding',
        image: '/images/section/porto/wall.jpg',
        category: 'Wall Moulding',
        title: 'Wall Moulding Minimalis',
        videoUrl: ''
    }
]

const GalleryItem: React.FC<{ item: GalleryItem; delay: number }> = ({ item, delay }) => {
    return (
        <motion.div
            className="col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
        >
            <div className="relative mb-6">
                {/* Image container with video button */}
                <div className="relative">
                    {/* Aspect ratio container using padding-bottom technique instead of aspect-ratio plugin */}
                    <div className="relative w-full bg-gray-200" style={{ paddingBottom: '100%' }}>
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover absolute inset-0 w-full h-full"
                        />
                    </div>

                    {/* {item.videoUrl && (
                        <div className="absolute top-0 left-0 p-4">
                            <Link
                                href={item.videoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white text-primary hover:text-white hover:bg-secondary w-12 h-12 flex items-center justify-center transition-colors duration-300"
                            >
                                <i className="fas fa-play"></i>
                            </Link>
                        </div>
                    )} */}

                    {/* Card that overlays the bottom of the image */}
                    <div className="absolute -bottom-6 left-6 right-6">
                        <div className="bg-white p-8 shadow-md">
                            <span className="block text-secondary text-sm font-medium mb-2">{item.category}</span>
                            <h3 className="text-gray-900 text-lg font-bold">{item.title}</h3>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

const PortfolioGallery = () => {
    // Split gallery items into rows of 3
    const firstRow = galleryItems.slice(0, 3)
    const secondRow = galleryItems.slice(3, 6)

    return (
        <>
            {/* First row of gallery */}
            <section className="pt-0 pb-12 px-4 md:px-12">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
                        {firstRow.map((item, index) => (
                            <GalleryItem key={item.id} item={item} delay={index * 0.2} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Second row of gallery */}
            <section className="pt-0 pb-24 px-4 md:px-12">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
                        {secondRow.map((item, index) => (
                            <GalleryItem key={item.id} item={item} delay={index * 0.2} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default PortfolioGallery