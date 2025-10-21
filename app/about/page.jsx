"use client";

import { siteConfig } from "@/config/siteConfig";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { motion } from "framer-motion";

// 💡 KURUMSAL/MODERN RENK PALETİ
const TEXT_COLOR = "text-indigo-600";
const DARK_BG = "bg-slate-900"; 

// Framer Motion varyantları
const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
    hidden: { opacity: 0, y: 30},
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function AboutPage() {
    return (
        <>
            <Navbar />
            
            {/* Hakkımızda Bölümü - Açık Tema (Görsel Odaklı) */}
            <section className="min-h-screen flex items-center bg-white py-32 px-6">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={containerVariants}
                    className="w-full max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-16"
                >
                    {/* Metin */}
                    <motion.div
                        variants={itemVariants}
                        className="w-full md:w-1/2 text-center md:text-left flex flex-col justify-center order-2 md:order-1"
                    >
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 tracking-tight">
                            <span className={TEXT_COLOR}>{siteConfig.about.title}</span>
                        </h2>

                        <div className="space-y-6">
                            {siteConfig.about.description.map((line, idx) => (
                                <p
                                    key={idx}
                                    className="text-gray-700 text-lg md:text-xl leading-relaxed"
                                >
                                    {line}
                                </p>
                            ))}
                        </div>
                    </motion.div>
                    
                    {/* Resim */}
                    <motion.div
                        variants={itemVariants}
                        className="w-full md:w-1/2 flex-shrink-0 order-1 md:order-2"
                        whileHover={{ scale: 1.02, rotate: 1 }}
                        transition={{ type: "spring", stiffness: 150 }}
                    >
                        <div className="relative w-full h-[400px] md:h-[550px] overflow-hidden rounded-3xl shadow-2xl shadow-indigo-300/50">
                            <Image
                                src={siteConfig.about.image}
                                alt="Hakkımızda"
                                fill
                                style={{ objectFit: 'cover' }}
                                className="transition-all duration-500 hover:scale-105"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </section>


            {/* Referanslar Bölümü - Koyu Tema (Derinlikli Kartlar) */}
            <section className={`${DARK_BG} py-20 md:py-32 px-6`}>
                <h2 className="text-4xl md:text-5xl font-extrabold mb-16 text-center text-white tracking-tight">
                    Müşterilerimiz <span className={TEXT_COLOR}>Ne Diyor?</span>
                </h2>

                <motion.div
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={containerVariants}
                    className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 max-w-7xl mx-auto items-stretch"
                >
                    {siteConfig.about.references.map((ref, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ y: -5, boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.6)" }}
                            className="bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-xl shadow-indigo-900/40 flex flex-col justify-between items-center text-center transition-all duration-300 h-full cursor-pointer"
                        >
                            <p className="text-gray-300 mb-6 text-lg italic leading-relaxed">
                                "{ref.comment}"
                            </p>
                            <div>
                                <h3 className="text-xl font-bold text-white">{ref.name}</h3>
                                <p className="text-indigo-400 text-sm mt-1">{ref.title}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </section>
            
            <Footer className={DARK_BG} />
        </>
    );
}

