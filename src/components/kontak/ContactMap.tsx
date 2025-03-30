'use client'

import React from 'react'
import { motion } from 'framer-motion'

const ContactMap = () => {
  // Koordinat lokasi bisnis Anda - ini contoh untuk kota Pekalongan
  // Ganti dengan koordinat yang tepat untuk lokasi Anda
  const latitude = -6.974992
  const longitude = 109.632431

  // Google Maps URL dengan koordinat lokasi yang telah ditentukan
  const googleMapsUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7573.075315387833!2d${longitude}!3d-6${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7021004e1553b1%3A0x1375609a2801fdc7!2sRumah!5e0!3m2!1sid!2sid!4v1743337183735!5m2!1sid!2sid`
  

  return (
    <section className="pb-24 px-4 md:px-12">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full h-0 pb-[56.25%] relative"
        >
          <iframe
            src={googleMapsUrl}
            className="absolute top-0 left-0 w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi SENI RUANG MINIMALIS PEKALONGAN"
          ></iframe>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactMap