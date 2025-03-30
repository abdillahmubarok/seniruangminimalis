'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
// Ganti lightbox dengan PhotoSwipe yang lebih stabil dan mudah diakses
import Lightbox from 'photoswipe-react'
import 'photoswipe/dist/photoswipe.css'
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

// Fungsi untuk mendapatkan padding bottom acak (untuk efek jarak yang bervariasi)
const getRandomSpacing = () => {
    const spacings = ['mb-3', 'mb-4', 'mb-5', 'mb-6'];
    return spacings[Math.floor(Math.random() * spacings.length)];
};

// Komponen Skeleton untuk item masonry
const MasonryItemSkeleton = ({ aspectRatio, spacing }: { aspectRatio: string, spacing: string }) => (
    <div className={`break-inside-avoid ${spacing}`}>
        <div className={`relative rounded-lg ${aspectRatio} bg-gray-200 overflow-hidden`}>
            <div className="absolute inset-0">
                <div className="animate-shimmer absolute inset-0 
                    bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:400%_100%]" />
            </div>
        </div>
    </div>
);

const ServiceGallery: React.FC<ServiceGalleryProps> = ({ images }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)
    const [randomizedImages, setRandomizedImages] = useState<any[]>([])
    const [visibleCount, setVisibleCount] = useState(12) // Default menampilkan 12 gambar
    
    // State untuk mengontrol loading dari keseluruhan gallery
    const [isGalleryLoading, setIsGalleryLoading] = useState(true)
    
    // State untuk melacak loading individual gambar
    const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({})
    
    // Konstanta untuk jumlah gambar yang ditambahkan per klik "load more"
    const IMAGES_PER_LOAD = 12
    
    // Ref untuk pelacakan jumlah gambar yang dimuat
    const loadedImagesCountRef = useRef(0)

    // Create skeleton layout model
    const [skeletonItems, setSkeletonItems] = useState<Array<{aspectRatio: string, spacing: string}>>([])

    // Persiapkan layout skeleton saat komponen dimuat pertama kali
    useEffect(() => {
        // Buat model skeleton yang sama dengan layout masonry yang akan datang
        const skeletonModels = Array(visibleCount).fill(null).map(() => ({
            aspectRatio: aspectRatios[Math.floor(Math.random() * aspectRatios.length)],
            spacing: getRandomSpacing()
        }))
        setSkeletonItems(skeletonModels)
        
        // Randomisasi tata letak saat komponen dimuat
        const imagesWithRandomProps = images.slice(0, 100).map((image, index) => {
            // Gunakan nilai acak untuk menentukan tata letak masonry
            const aspectRatio = index < skeletonModels.length 
                ? skeletonModels[index].aspectRatio // Gunakan model skeleton yang sama
                : aspectRatios[Math.floor(Math.random() * aspectRatios.length)];
                
            const spacing = index < skeletonModels.length
                ? skeletonModels[index].spacing // Gunakan model skeleton yang sama
                : getRandomSpacing();

            // Tentukan ukuran untuk Lightbox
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
        
        // Simulasi loading awal (opsional)
        const timer = setTimeout(() => {
            // Default to showing the gallery after 800ms even if images aren't loaded,
            // to avoid gallery being stuck in loading state if images fail
            setIsGalleryLoading(false);
        }, 800);
        
        return () => clearTimeout(timer);
    }, [images, visibleCount]);

    const openLightbox = (index: number) => {
        setCurrentImageIndex(index)
        setIsOpen(true)
    }

    // Handler untuk menandai ketika gambar dimuat
    const handleImageLoaded = (index: number) => {
        setLoadedImages(prev => ({
            ...prev,
            [index]: true
        }))
        
        loadedImagesCountRef.current += 1;
        
        // Jika semua gambar yang visible sudah dimuat, set gallery loading ke false
        if (loadedImagesCountRef.current >= Math.min(visibleCount, randomizedImages.length)) {
            setIsGalleryLoading(false);
        }
    }

    // Fungsi untuk menangani klik tombol "Load More"
    const handleLoadMore = () => {
        // Set loading hanya untuk gambar baru yang akan dimuat
        setVisibleCount(prevCount => prevCount + IMAGES_PER_LOAD)
    }

    // Mempersiapkan format gambar untuk PhotoSwipe
    const photoSwipeItems = randomizedImages.map(img => ({
        src: img.src,
        w: img.width,
        h: img.height,
        title: img.alt
    }))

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

            {/* Tampilkan skeleton layout saat loading */}
            <AnimatePresence>
                {isGalleryLoading && (
                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="columns-2 sm:columns-2 md:columns-3 gap-4 space-y-4"
                        style={{ columnFill: 'balance' }}
                    >
                        {skeletonItems.map((item, idx) => (
                            <MasonryItemSkeleton 
                                key={`skeleton-${idx}`} 
                                aspectRatio={item.aspectRatio} 
                                spacing={item.spacing} 
                            />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Masonry Gallery - Tampil setelah loading */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isGalleryLoading ? 0 : 1 }}
                transition={{ duration: 0.4 }}
                className={`columns-2 sm:columns-2 md:columns-3 gap-4 space-y-4 ${isGalleryLoading ? 'hidden' : 'block'}`}
                style={{ columnFill: 'balance' }}
            >
                {randomizedImages.slice(0, visibleCount).map((image, index) => (
                    <motion.div
                        key={`gallery-image-${index}`}
                        className={`break-inside-avoid ${image.spacing}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: Math.min(index * 0.05, 1.5) }}
                    >
                        <div
                            className={`relative cursor-pointer group overflow-hidden rounded-lg ${image.aspectRatio}`}
                            onClick={() => openLightbox(index)}
                        >
                            {/* Individual image skeleton while loading */}
                            {!loadedImages[index] && (
                                <div className="absolute inset-0 bg-gray-200 rounded-lg overflow-hidden">
                                    <div className="animate-shimmer absolute inset-0 
                                        bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:400%_100%]" />
                                </div>
                            )}
                            
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                                className={`object-cover transition-transform duration-500 group-hover:scale-105 rounded-lg ${
                                    loadedImages[index] ? 'opacity-100' : 'opacity-0'
                                }`}
                                loading={index < 6 ? "eager" : "lazy"} // Load lebih cepat untuk 6 gambar pertama
                                onLoad={() => handleImageLoaded(index)}
                            />

                            {/* Overlay on hover - only show when image is loaded */}
                            {loadedImages[index] && (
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
                            )}
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Load More Button - Tampil hanya jika masih ada gambar lagi */}
            {hasMoreImages && !isGalleryLoading && (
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

            {/* PhotoSwipe Lightbox */}
            {isOpen && (
                <Lightbox
                    items={photoSwipeItems}
                    isOpen={isOpen}
                    options={{
                        close: () => setIsOpen(false),
                        index: currentImageIndex,
                        showAnimationDuration: 250,
                        hideAnimationDuration: 250,
                        bgOpacity: 0.85,
                        spacing: 0.12,
                        allowPanToNext: true,
                        maxSpreadZoom: 3,
                        closeOnScroll: false,
                        closeOnVerticalDrag: true,
                        history: false,
                        captionEl: true,
                        fullscreenEl: true,
                        zoomEl: true,
                        shareEl: false,
                        counterEl: true,
                        arrowEl: true,
                        preloaderEl: true
                    }} closeHandler={function (): void {
                        throw new Error('Function not implemented.')
                    } }                />
            )}
        </div>
    )
}

export default ServiceGallery