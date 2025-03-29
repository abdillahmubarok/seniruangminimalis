'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface Package {
  title: string
  price: string
  image: string
  link: string
}

interface ServicePackagesProps {
  packages: Package[]
}

const ServicePackages: React.FC<ServicePackagesProps> = ({ packages }) => {
  return (
    <div>
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-secondary uppercase text-sm font-semibold tracking-wider"
      >
        Paket
      </motion.span>
      
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-4xl font-bold mt-2 mb-4"
      >
        Paket Unggulan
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
      
      <div className="space-y-8">
        {packages.map((pkg, index) => (
          <motion.div
            key={`package-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            className="flex flex-col sm:flex-row bg-white border border-gray-200 rounded-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="relative w-full sm:w-1/3 h-48 sm:h-auto">
              <Image 
                src={pkg.image} 
                alt={pkg.title}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            
            <div className="p-4 sm:p-6 flex flex-col justify-between w-full sm:w-2/3">
              <div>
                <h3 className="text-lg font-semibold mb-2">{pkg.title}</h3>
                <p className="text-secondary font-bold mb-4">{pkg.price}</p>
              </div>
              
              <Link 
                href={pkg.link}
                className="text-primary hover:text-secondary transition-colors duration-300 inline-flex items-center group"
              >
                <span className="pb-1 border-b-2 border-primary group-hover:border-secondary transition-colors duration-300">
                  Lihat Detail
                </span>
                <i className="fas fa-arrow-right ml-2 transform group-hover:translate-x-1 transition-transform duration-300"></i>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default ServicePackages