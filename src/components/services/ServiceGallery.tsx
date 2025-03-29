'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import Counter from 'yet-another-react-lightbox/plugins/counter'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/thumbnails.css'
import 'yet-another-react-lightbox/plugins/counter.css'

// Import CSS untuk custom styling
import '../../app/globals.css'

interface ServiceGalleryProps {
    images: {
        src: string
        alt: string
    }[]
}

// Aspek rasio yang bisa digunakan untuk variasi
const aspectRatios = ['aspect-square', 'aspect-video', 'aspect-[4/3]', 'aspect-[2/3]', 'aspect-[3/2]', 'aspect-[9/16]', 'aspect-[1/1.5]'];

// Fungsi untuk mendapatkan class tinggi acak
const getRandomHeight = () => {
    const heights = ['h-auto', 'h-full'];
    return heights[Math.floor(Math.random() * heights.length)];
};

// Fungsi untuk mendapatkan padding bottom acak (untuk efek jarak yang bervariasi)
const getRandomSpacing = () => {
    const spacings = ['mb-3', 'mb-4', 'mb-5', 'mb-6'];
    return spacings[Math.floor(Math.random() * spacings.length)];
};

const ServiceGallery: React.FC<ServiceGalleryProps> = ({ images }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)
    const [randomizedImages, setRandomizedImages] = useState<any[]>([])
    const [visibleCount, setVisibleCount] = useState(12) // Default menampilkan 12 gambar
    
    // Konstanta untuk jumlah gambar yang ditambahkan per klik "load more"
    const IMAGES_PER_LOAD = 12

    // Randomisasi tata letak saat komponen dimuat
    useEffect(() => {
        // Tambahkan properti tambahan untuk setiap gambar
        const imagesWithRandomProps = images.slice(0, 100).map((image, index) => {
            // Gunakan nilai acak untuk menentukan tata letak masonry
            const aspectRatio = aspectRatios[Math.floor(Math.random() * aspectRatios.length)];
            const spacing = getRandomSpacing();

            // Tentukan ukuran untuk Lightbox (perkiraan)
            let width = 1200;
            let height = 800;

            // Sesuaikan height berdasarkan aspectRatio
            if (aspectRatio === 'aspect-square') height = width; // 1:1
            else if (aspectRatio === 'aspect-video') height = width * 9 / 16; // 16:9
            else if (aspectRatio === 'aspect-[4/3]') height = width * 3 / 4; // 4:3
            else if (aspectRatio === 'aspect-[2/3]') height = width * 3 / 2; // 2:3
            else if (aspectRatio === 'aspect-[3/2]') height = width * 2 / 3; // 3:2
            else if (aspectRatio === 'aspect-[9/16]') height = width * 16 / 9; // 9:16
            else if (aspectRatio === 'aspect-[1/1.5]') height = width * 1.5; // 1:1.5

            return {
                ...image,
                aspectRatio,
                spacing,
                width,
                height
            };
        });

        setRandomizedImages(imagesWithRandomProps);
    }, [images]);

    const openLightbox = (index: number) => {
        setCurrentImageIndex(index)
        setIsOpen(true)
    }

    // Mempersiapkan format gambar untuk Lightbox
    const lightboxImages = randomizedImages.map(img => ({
        src: img.src,
        alt: img.alt,
        width: img.width,
        height: img.height
    }))

    // Fungsi untuk menangani klik tombol "Load More"
    const handleLoadMore = () => {
        setVisibleCount(prevCount => prevCount + IMAGES_PER_LOAD)
    }

    // Mendapatkan apakah masih ada gambar lain yang bisa ditampilkan
    const hasMoreImages = visibleCount < randomizedImages.length

    return (
        <div className="mb-16">
            <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-secondary uppercase text-sm font-semibold tracking-wider"
            >
                Galeri
            </motion.span>

            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl md:text-4xl font-bold mt-2 mb-4"
            >
                Portfolio Pekerjaan Kami
            </motion.h2>

            <div className="w-24 h-4 mb-8">
                <svg
                    width="96"
                    height="12"
                    viewBox="0 0 96 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M0 12L8 0L16 12L24 0L32 12L40 0L48 12L56 0L64 12L72 0L80 12L88 0L96 12"
                        stroke="#FABB51"
                        strokeWidth="2"
                        strokeLinecap="square"
                    />
                </svg>
            </div>

            {/* Dynamic Masonry Gallery - Fixed for mobile */}
            <div
                className="columns-2 sm:columns-2 md:columns-3 gap-4 space-y-4"
                style={{ columnFill: 'balance' }}
            >
                {randomizedImages.slice(0, visibleCount).map((image, index) => (
                    <motion.div
                        key={`gallery-image-${index}`}
                        className={`break-inside-avoid ${image.spacing}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: Math.min(index * 0.05, 1.5) }} // Batasi delay maksimum
                    >
                        <div
                            className={`relative cursor-pointer group overflow-hidden rounded-lg ${image.aspectRatio}`}
                            onClick={() => openLightbox(index)}
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105 rounded-lg"
                                loading={index < 6 ? "eager" : "lazy"} // Load lebih cepat untuk 6 gambar pertama
                            />

                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="bg-white p-3 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-6 w-6 text-primary"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Load More Button - Tampil hanya jika masih ada gambar lagi */}
            {hasMoreImages && (
                <div className="mt-10 text-center">
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={handleLoadMore}
                        className="px-6 py-3 bg-secondary text-white font-medium rounded-md hover:bg-secondary-dark transition-colors duration-300 inline-flex items-center"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 mr-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                            />
                        </svg>
                        Lihat Lebih Banyak
                        <span className="text-sm ml-2">
                            ({visibleCount}/{randomizedImages.length})
                        </span>
                    </motion.button>
                </div>
            )}

            {/* Lightbox Component - Menggunakan class styling */}
            <div className="custom-lightbox-container">
                <Lightbox
                    open={isOpen}
                    close={() => setIsOpen(false)}
                    slides={lightboxImages}
                    index={currentImageIndex}
                    plugins={[Thumbnails, Zoom, Counter]}
                    thumbnails={{
                        position: 'bottom',
                        width: 120,
                        height: 80,
                        border: 2,
                        borderRadius: 8,
                        padding: 4,
                        gap: 16
                    }}
                    zoom={{
                        maxZoomPixelRatio: 3,
                        zoomInMultiplier: 2,
                        doubleTapDelay: 300,
                    }}
                    counter={{ container: { style: { top: '12px', right: '12px' } } }}
                    className="custom-lightbox"
                />
            </div>
        </div>
    )
}

export default ServiceGallery