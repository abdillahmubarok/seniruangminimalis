'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface FAQ {
  question: string
  answer: string
}

interface ServiceFAQProps {
  faqs: FAQ[]
}

const ServiceFAQ: React.FC<ServiceFAQProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  // Bagi FAQ menjadi 2 kolom untuk tampilan desktop
  const halfLength = Math.ceil(faqs.length / 2)
  const leftColumnFAQs = faqs.slice(0, halfLength)
  const rightColumnFAQs = faqs.slice(halfLength)

  return (
    <div className="mb-8">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-secondary uppercase text-sm font-semibold tracking-wider"
      >
        Tanya Jawab
      </motion.span>
      
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-4xl font-bold mt-2 mb-4"
      >
        Pertanyaan Yang Sering Diajukan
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
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-4">
          {leftColumnFAQs.map((faq, index) => (
            <FAQItem 
              key={`faq-l-${index}`}
              faq={faq} 
              isOpen={openIndex === index} 
              toggleFAQ={() => toggleFAQ(index)}
              delay={0.1 * index}
            />
          ))}
        </div>
        
        {/* Right Column */}
        <div className="space-y-4">
          {rightColumnFAQs.map((faq, index) => (
            <FAQItem 
              key={`faq-r-${index}`}
              faq={faq} 
              isOpen={openIndex === index + halfLength} 
              toggleFAQ={() => toggleFAQ(index + halfLength)}
              delay={0.1 * (index + halfLength)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

interface FAQItemProps {
  faq: FAQ
  isOpen: boolean
  toggleFAQ: () => void
  delay: number
}

const FAQItem: React.FC<FAQItemProps> = ({ faq, isOpen, toggleFAQ, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="border-b border-gray-200 pb-4"
    >
      <button
        onClick={toggleFAQ}
        className="flex justify-between items-center w-full py-4 px-6 bg-primary text-white hover:bg-primary/90 transition-colors duration-300 rounded-sm"
      >
        <span className="font-medium text-left">{faq.question}</span>
        <i className={`fas ${isOpen ? 'fa-minus' : 'fa-plus'} transition-transform duration-300`}></i>
      </button>
      
      <div 
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-4 bg-gray-50 text-gray-700 rounded-sm">
          {faq.answer}
        </div>
      </div>
    </motion.div>
  )
}

export default ServiceFAQ