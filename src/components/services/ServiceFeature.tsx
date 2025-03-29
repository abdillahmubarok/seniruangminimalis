'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface ServiceFeatureProps {
  features: string[]
}

const ServiceFeature: React.FC<ServiceFeatureProps> = ({ features }) => {
  // Bagi fitur menjadi 3 kolom untuk tampilan desktop
  const chunkedFeatures = chunk(features, Math.ceil(features.length / 3))

  return (
    <div className="mb-16">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-secondary uppercase text-sm font-semibold tracking-wider"
      >
        Features
      </motion.span>
      
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-4xl font-bold mt-2 mb-4"
      >
        Keunggulan Layanan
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
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {chunkedFeatures.map((column, columnIndex) => (
          <div key={`column-${columnIndex}`}>
            <ul className="space-y-4">
              {column.map((feature, featureIndex) => (
                <motion.li
                  key={`feature-${columnIndex}-${featureIndex}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.1 * (featureIndex + columnIndex * (features.length / 3))
                  }}
                  className="flex items-start"
                >
                  <i className="fas fa-check-circle text-primary text-xl mt-1 mr-3"></i>
                  <span className="text-gray-700">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

// Utility function untuk membagi array menjadi chunks
const chunk = <T,>(array: T[], size: number): T[][] => {
  const chunkedArr = []
  let index = 0
  while (index < array.length) {
    chunkedArr.push(array.slice(index, index + size))
    index += size
  }
  return chunkedArr
}

export default ServiceFeature