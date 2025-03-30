'use client'
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface ServiceOverviewProps {
  image: string
  content: string
}

const ServiceOverview: React.FC<ServiceOverviewProps> = ({ image, content }) => {
  return (
    <div className="mb-16">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-secondary uppercase text-sm font-semibold tracking-wider"
      >
        Overview
      </motion.span>
      
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-4xl font-bold mt-2 mb-4"
      >
        Interior Design For Rumah, Kantor & Banyak Lagi
      </motion.h2>
      
      <div className="w-24 h-4 mb-6">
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
      
      <div className="mb-8">
        {/* Menggunakan rasio aspek 16:9 untuk memastikan orientasi horizontal */}
        <div className="relative w-full aspect-[16/9] overflow-hidden rounded-md mb-8">
          <Image
            src={image}
            alt="Service overview"
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover object-center hover:scale-105 transition-transform duration-700"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="prose prose-lg max-w-none"
        >
          {content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="text-gray-700 mb-4">
              {paragraph}
            </p>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default ServiceOverview