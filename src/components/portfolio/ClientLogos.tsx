'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

// Logo item type
interface LogoItem {
    id: string
    image: string
    alt: string
}

// Sample logo data
const logoItems: LogoItem[] = [
    {
        id: 'logo-1',
        image: '/images/clients/logoipsum-logo-50.png',
        alt: 'Client Logo 1'
    },
    {
        id: 'logo-2',
        image: '/images/clients/logoipsum-logo-48.png',
        alt: 'Client Logo 2'
    },
    {
        id: 'logo-3',
        image: '/images/clients/logoipsum-logo-49.png',
        alt: 'Client Logo 3'
    },
    {
        id: 'logo-4',
        image: '/images/clients/logoipsum-logo-45.png',
        alt: 'Client Logo 4'
    },
    {
        id: 'logo-5',
        image: '/images/clients/logoipsum-logo-47.png',
        alt: 'Client Logo 5'
    },
    {
        id: 'logo-6',
        image: '/images/clients/logoipsum-logo-44.png',
        alt: 'Client Logo 6'
    }
]

const ClientLogos = () => {
    const [slidesToShow, setSlidesToShow] = useState(4)
    const carouselRef = useRef<HTMLDivElement>(null)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [maxIndex, setMaxIndex] = useState(logoItems.length - slidesToShow)

    // Adjust slides to show based on screen size
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setSlidesToShow(2)
            } else if (window.innerWidth < 1024) {
                setSlidesToShow(3)
            } else {
                setSlidesToShow(4)
            }
        }

        // Set initial value
        handleResize()

        // Update on resize
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    // Update maxIndex when slidesToShow changes
    useEffect(() => {
        setMaxIndex(Math.max(0, logoItems.length - slidesToShow))
    }, [slidesToShow])

    // Auto scroll effect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex >= maxIndex ? 0 : prevIndex + 1
            )
        }, 3000)

        return () => clearInterval(interval)
    }, [maxIndex])

    return (
        <section className="pb-24 px-4 md:px-12">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    className="bg-gray-100 py-12 px-8 md:px-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div
                        ref={carouselRef}
                        className="overflow-hidden"
                    >
                        <div
                            className="flex transition-transform duration-500 ease-in-out"
                            style={{
                                transform: `translateX(-${currentIndex * (100 / slidesToShow)}%)`,
                                width: `${(logoItems.length / slidesToShow) * 100}%`
                            }}
                        >
                            {logoItems.map((logo) => (
                                <div
                                    key={logo.id}
                                    className="flex-shrink-0 px-6"
                                    style={{ width: `${100 / logoItems.length * slidesToShow}%` }}
                                >
                                    <div className="flex justify-center items-center h-24">
                                        <Image
                                            src={logo.image}
                                            alt={logo.alt}
                                            width={150}
                                            height={50}
                                            className="max-h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default ClientLogos