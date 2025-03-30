'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Script from 'next/script'
import { Turnstile } from "@marsidev/react-turnstile";
import { toast, Toaster } from "sonner";

const ContactForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        message: ''
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null)
    const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!turnstileToken) {
            toast.error("error.turnstileToken");
            return;
        }

        setIsSubmitting(true)

        try {
            // Simulasi pengiriman form
            await new Promise(resolve => setTimeout(resolve, 1000))

            // Format WhatsApp URL dengan data form
            const whatsappNumber = '6285643132938'

            // Format tanggal hari ini
            const today = new Date()
            const formattedDate = today.toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            })

            // Membuat pesan WhatsApp
            const message = `*PESAN DARI WEBSITE*
-----------------------------
Tanggal: ${formattedDate}
*INFO KONTAK*
Nama: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Nomor Telepon: ${formData.phoneNumber}
*PESAN*
${formData.message}
-----------------------------
Terkirim melalui: Website Ikmal Plafon`

            const encodedMessage = encodeURIComponent(message)
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`

            // Buka WhatsApp di jendela yang sama
            window.location.href = whatsappUrl

            setSubmitStatus('success')
            // Reset form setelah berhasil
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phoneNumber: '',
                message: ''
            })
        } catch (error) {
            console.error('Error submitting form:', error)
            setSubmitStatus('error')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <>
            <section className="py-24 md:py-24 px-4 md:px-12">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Left Column - Contact Info */}
                        <div>
                            <motion.span
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="text-secondary uppercase text-sm font-semibold tracking-wider"
                            >
                                Bicara dengan Kami
                            </motion.span>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
                                    Tetap Terhubung <span className="text-secondary">Dan Mari</span> Hubungi Tim Kami
                                </h2>
                            </motion.div>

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

                            <p className="text-gray-600 mb-8">
                                Kami siap membantu Anda mewujudkan ruangan impian melalui layanan interior dan plafon berkualitas.
                                Jangan ragu untuk menghubungi kami untuk konsultasi gratis atau permintaan penawaran.
                            </p>

                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <i className="fas fa-map-marker-alt text-primary text-xl mt-1 mr-4"></i>
                                    <span>Desa Jetak Lengkong, Dukuh Blumbang, RT04/RW02
                                        Kec. Wonopringgo 51181
                                        Pekalongan, Jawa Tengah - Indonesia</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-envelope text-primary text-xl mt-1 mr-4"></i>
                                    <span><Link href="mailto:info@jasaplafon.id">info@jasaplafon.id</Link></span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-phone-square-alt text-primary text-xl mt-1 mr-4"></i>
                                    <span>(+62) 856-4313-2938</span>
                                </li>
                            </ul>
                        </div>

                        {/* Right Column - Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-primary text-white p-8 md:p-12"
                        >
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <input
                                            type="text"
                                            name="firstName"
                                            placeholder="Nama Depan"
                                            required
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            className="w-full p-3 bg-white border border-white/20 text-primary placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-secondary"
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="text"
                                            name="lastName"
                                            placeholder="Nama Belakang"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            className="w-full p-3 bg-white border border-white/20 text-primary placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-secondary"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Alamat Email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full p-3 bg-white border border-white/20 text-primary placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-secondary"
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="tel"
                                            name="phoneNumber"
                                            placeholder="Nomor Telepon"
                                            required
                                            value={formData.phoneNumber}
                                            onChange={handleChange}
                                            className="w-full p-3 bg-white border border-white/20 text-primary placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-secondary"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <textarea
                                        name="message"
                                        placeholder="Pesan Anda..."
                                        rows={5}
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full p-3 bg-white border border-white/20 text-primary placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-secondary"
                                    ></textarea>
                                </div>

                                <Turnstile
                                    siteKey="0x4AAAAAABDHfbipPDiclNWb"
                                    onSuccess={(token) => setTurnstileToken(token)}
                                    onExpire={() => setTurnstileToken(null)}
                                    options={{ theme: "light" }}
                                />

                                <div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting || !turnstileToken}
                                        className="bg-secondary text-primary hover:bg-white hover:text-primary px-8 py-3 font-semibold transition-colors duration-300 flex items-center disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                                                    <circle
                                                        className="opacity-25"
                                                        cx="12"
                                                        cy="12"
                                                        r="10"
                                                        stroke="currentColor"
                                                        strokeWidth="4"
                                                    ></circle>
                                                    <path
                                                        className="opacity-75"
                                                        fill="currentColor"
                                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                    ></path>
                                                </svg>
                                                Mengirim...
                                            </>
                                        ) : (
                                            'Dapatkan Penawaran'
                                        )}
                                    </button>
                                </div>

                                {submitStatus === 'success' && (
                                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                                        Pesan berhasil dikirim. Kami akan segera menghubungi Anda.
                                    </div>
                                )}

                                {submitStatus === 'error' && (
                                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                                        Terjadi kesalahan. Mohon coba lagi nanti.
                                    </div>
                                )}
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    )
}

// Tambahkan deklarasi global untuk window
declare global {
    interface Window {
        turnstileCallback: (token: string) => void;
    }
}

export default ContactForm