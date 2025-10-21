"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/siteConfig";
import { motion } from "framer-motion";

// 💡 KURUMSAL/MODERN RENK PALETİ
const PRIMARY_COLOR = "bg-indigo-600";
const HOVER_COLOR = "hover:bg-indigo-700";
const RING_COLOR = "focus:ring-indigo-600";
const TEXT_COLOR = "text-indigo-600";
const DARK_BG = "bg-slate-900"; 

// Framer Motion varyantları
const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
        opacity: 1, 
        transition: { 
            staggerChildren: 0.1, 
            delayChildren: 0.2 
        } 
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ContactPage() {
    return (
        <>
            <Navbar />
            {/* İletişim Bölümü - Koyu Arka Plan */}
            <section className={`min-h-screen flex flex-col items-center justify-center ${DARK_BG} py-32 px-6`}>
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="w-full max-w-4xl text-center"
                >
                    {/* Başlık - Daha Büyük ve Kalın */}
                    <motion.h2 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold mb-6 text-white tracking-tight">
                        Bizimle <span className={TEXT_COLOR}>İletişime</span> Geçin
                    </motion.h2>

                    {/* Açıklama - Açık Gri metin */}
                    <motion.p variants={itemVariants} className="text-gray-400 text-xl mb-16 text-center max-w-3xl mx-auto">
                        {siteConfig.contact.description}
                    </motion.p>

                    {/* Form Alanı - Şık Beyaz Kart */}
                    <motion.form 
                        variants={itemVariants}
                        className="w-full max-w-xl mx-auto p-8 md:p-12 bg-white rounded-2xl shadow-2xl space-y-6 border-t-8 border-indigo-600"
                    >
                        {/* Giriş Alanları - Sade, kurumsal focus halkası */}
                        <input
                            type="text"
                            placeholder="Adınız ve Soyadınız"
                            className={`w-full border border-gray-300 rounded-lg p-4 focus:ring-2 ${RING_COLOR} focus:outline-none text-lg text-gray-900`}
                        />
                        <input
                            type="email"
                            placeholder="E-posta Adresiniz"
                            className={`w-full border border-gray-300 rounded-lg p-4 focus:ring-2 ${RING_COLOR} focus:outline-none text-lg text-gray-900`}
                        />
                        <textarea
                            placeholder="Mesajınız..."
                            className={`w-full border border-gray-300 rounded-lg p-4 focus:ring-2 ${RING_COLOR} focus:outline-none text-lg text-gray-900`}
                            rows={6}
                        />
                        
                        {/* Gönder Butonu - Kurumsal mavi renk, dolu ve yuvarlak */}
                        <button
                            type="submit"
                            className={`w-full ${PRIMARY_COLOR} text-white font-bold py-4 rounded-full ${HOVER_COLOR} transition-colors shadow-xl shadow-indigo-500/50 uppercase tracking-widest text-lg`}
                        >
                            Mesajı Gönder
                        </button>
                    </motion.form>
                </motion.div>
            </section>

            <Footer className={DARK_BG} /> 
        </>
    );
}

