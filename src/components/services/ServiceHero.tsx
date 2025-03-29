'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface ServiceHeroProps {
    title: string
    description?: string
    backgroundImage: string
}

const ServiceHero: React.FC<ServiceHeroProps> = ({
    title,
    description,
    backgroundImage
}) => {
    const [scrollY, setScrollY] = useState(0)
    const [imageLoaded, setImageLoaded] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY)
        }

        // Add event listener
        window.addEventListener('scroll', handleScroll, { passive: true })

        // Remove event listener on cleanup
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    // Calculate parallax effect - limited to prevent issues
    const parallaxOffset = Math.min(scrollY * 0.2, 100)

    return (
        <section className="relative overflow-hidden min-h-[50vh] md:min-h-[60vh] flex items-center">
            {/* Background Container */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
                {/* Background Overlay */}
                <div className="absolute inset-0 bg-black opacity-60 z-10"></div>

                {/* Background Image with Parallax */}
                <div
                    className="absolute inset-0 w-full h-full transform transition-transform duration-200"
                    style={{ transform: `translateY(${parallaxOffset}px)` }}
                >
                    <Image
                        src={backgroundImage}
                        alt={title}
                        fill
                        sizes="100vw"
                        priority
                        onLoad={() => setImageLoaded(true)}
                        className={`object-cover object-center transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                            }`}
                    />
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 pt-24 pb-16 md:py-16 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Left Column - Breadcrumb & Title */}
                    <div className="text-white max-w-xl">
                        {/* Breadcrumb navigation */}
                        <nav className="flex items-center space-x-6 mb-6 mt-6 md:mt-0">
                            <Link
                                href="/"
                                className="text-white hover:text-secondary transition-colors"
                            >
                                Beranda
                            </Link>
                            <span>
                                <i className="fas fa-caret-right text-secondary"></i>
                            </span>
                            <Link
                                href="/layanan"
                                className="text-white hover:text-secondary transition-colors"
                            >
                                Layanan
                            </Link>
                            <span>
                                <i className="fas fa-caret-right text-secondary"></i>
                            </span>
                            <span className="text-secondary">{title}</span>
                        </nav>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white"
                        >
                            {title}
                        </motion.h1>

                        <div className="w-24 h-1 mb-6">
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

                        {description && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="text-white/90 text-lg"
                            >
                                {description}
                            </motion.p>
                        )}
                    </div>

                    {/* Right Column - Play Button (hidden on mobile)
          <div className="hidden md:flex items-center justify-center">
            <Link
              href="https://www.youtube.com/watch?v=XHOmBV4js_E"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-secondary text-primary hover:text-white rounded-full w-16 h-16 flex items-center justify-center transition-colors duration-300"
            >
              <i className="fas fa-play text-lg"></i>
            </Link>
          </div> */}
                </div>
            </div>
        </section>
    )
}

export default ServiceHero