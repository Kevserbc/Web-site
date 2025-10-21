"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, Phone, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import { siteConfig } from "@/config/siteConfig";
import Footer from "@/components/Footer";
import ChatBubble from "@/components/ChatBubble";
import Image from "next/image"; 

// 💡 KURUMSAL VE KONTRASTLI RENK PALETİ
const PRIMARY_COLOR = "bg-indigo-600";
const HOVER_COLOR = "hover:bg-indigo-700";
const TEXT_COLOR = "text-indigo-600"; // Vurgu rengi

// KOYU TONLAR (Hizmetler, Şubeler ve Footer için)
const DARK_BG = "bg-slate-900"; // Genel site arkaplanı: Koyu Slate
const DARK_CARD_BG = "bg-slate-800"; // Kart arkaplanı
const LIGHT_BG = "bg-white"; // Kontrast bölümü (Harita/Şube başlığı için)

// Framer Motion varyantları (Aynı kaldı)
const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const slideVariants = {
    enter: (direction) => ({
        x: direction > 0 ? 1000 : -1000,
        opacity: 0,
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1,
    },
    exit: (direction) => ({
        zIndex: 0,
        x: direction < 0 ? 1000 : -1000,
        opacity: 0,
    }),
};

export default function HomePage() {
    const slides = siteConfig.heroSlides;
    const [[index, direction], setIndex] = useState([0, 0]);

    // Otomatik Kaydırma
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex(([prevIndex]) => [
                (prevIndex + 1) % slides.length,
                1,
            ]);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const paginate = (newDirection) => {
        setIndex(([prevIndex, _]) => [
            (prevIndex + newDirection + slides.length) % slides.length,
            newDirection,
        ]);
    };

    const prevSlide = () => paginate(-1);
    const nextSlide = () => paginate(1);

    const setManualIndex = (newIndex) => {
        const newDirection = newIndex > index ? 1 : -1;
        setIndex([newIndex, newDirection]);
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />

            <main className="flex-1">
                {/* 1. BÖLÜM: Hero Slider - YÜKSEKLİK DEĞİŞİKLİĞİ BURADA YAPILDI */}
                {/* h-screen yerine h-[80vh] kullandık. Bu, ekran yüksekliğinin %80'i demektir. */}
                <div className="relative w-full h-[80vh] overflow-hidden"> 
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={`/images/hero-slide-${(index % 3) + 1}.jpg`}
                            alt={slides[index].title}
                            fill
                            priority
                            style={{ objectFit: 'cover' }}
                            className="transition-all duration-1000 ease-in-out"
                        />
                        {/* HAFİF BEYAZ OVERLAY (Açık görünüm için) */}
                        <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]"></div> 
                    </div>

                    <AnimatePresence initial={false} custom={direction}>
                        <motion.div
                            key={index}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.3 } }}
                            className="absolute w-full h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10"
                        >
                            <div className="p-4 md:p-8 rounded-xl max-w-4xl">
                                <motion.h1
                                    initial={{ y: -50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
                                    // Başlık Rengi: Koyu Gri/Siyah (Açık arkaplana uyumlu)
                                    className="text-5xl md:text-7xl font-extrabold mb-4 text-gray-900 tracking-tight leading-tight drop-shadow-lg"
                                >
                                    {slides[index].title}
                                </motion.h1>
                                <motion.p
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.4, type: "spring", stiffness: 120 }}
                                    // Açıklama Rengi: Gri
                                    className="text-lg md:text-xl text-gray-700 mb-10 max-w-xl mx-auto drop-shadow-md"
                                >
                                    {slides[index].description}
                                </motion.p>
                                <motion.a
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 10 }}
                                    href={slides[index].buttonLink}
                                    className={`${PRIMARY_COLOR} ${HOVER_COLOR} transition-all duration-300 text-white font-semibold px-10 py-4 rounded-full shadow-xl shadow-indigo-300/50 uppercase tracking-widest inline-block text-sm md:text-base`}
                                >
                                    {slides[index].buttonText}
                                </motion.a>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Oklar - Açık Arkaplanda Koyu Oklar */}
                    <button
                        onClick={prevSlide}
                        aria-label="Previous Slide"
                        className="absolute left-4 md:left-8 top-1/2 p-3 bg-gray-900/10 text-gray-800 hover:bg-gray-900/20 transition rounded-full -translate-y-1/2 z-20 backdrop-blur-sm"
                    >
                        <ChevronLeft size={28} />
                    </button>
                    <button
                        onClick={nextSlide}
                        aria-label="Next Slide"
                        className="absolute right-4 md:right-8 top-1/2 p-3 bg-gray-900/10 text-gray-800 hover:bg-gray-900/20 transition rounded-full -translate-y-1/2 z-20 backdrop-blur-sm"
                    >
                        <ChevronRight size={28} />
                    </button>

                    {/* Dot Göstergeler */}
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
                        {slides.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setManualIndex(i)}
                                aria-label={`Go to slide ${i + 1}`}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                    i === index ? `${PRIMARY_COLOR} scale-125 shadow-md` : "bg-gray-700 opacity-60 hover:opacity-100"
                                }`}
                            />
                        ))}
                    </div>
                </div>

                {/* 2. BÖLÜM: Hizmetlerimiz - KOYU TEMA */}
                <section
                    id="services"
                    className={`min-h-screen flex flex-col justify-center items-center ${DARK_BG} py-20 md:py-32 w-full`}
                >
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        variants={containerVariants}
                        className="text-center max-w-7xl px-6 lg:px-8"
                    >
                        {/* Başlık - Beyaz Metin */}
                        <motion.h2
                            variants={itemVariants}
                            className="text-4xl md:text-5xl font-extrabold mb-4 text-white tracking-tight"
                        >
                            <span className={TEXT_COLOR}>Neden</span> Bizi Seçmelisiniz?
                        </motion.h2>

                        <motion.p
                            variants={itemVariants}
                            className="text-xl text-gray-400 mb-20 max-w-3xl mx-auto"
                        >
                            Tecrübe, uzmanlık ve yenilikçi çözümlerle işinizi geleceğe taşıyoruz.
                        </motion.p>

                        {/* Kartlar düzeni - Koyu Kartlar */}
                        <motion.div
                            variants={containerVariants}
                            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 place-items-stretch"
                        >
                            {siteConfig.services.map((service, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={itemVariants}
                                    whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.6)" }}
                                    className={`${DARK_CARD_BG} w-full p-8 rounded-xl border border-slate-700 shadow-xl transition-all duration-300 text-left flex flex-col justify-start group cursor-pointer min-h-[250px]`}
                                >
                                    {/* İkon arka planı */}
                                    <div className={`p-4 inline-block rounded-full mb-5 ${PRIMARY_COLOR} group-hover:bg-indigo-500 transition-colors`}>
                                        <Zap className="text-white" size={28} />
                                    </div>

                                    <h3 className="text-2xl font-bold mb-3 text-white">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-400 text-base leading-relaxed">
                                        {service.description}
                                    </p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </section>

                {/* 3. BÖLÜM: Şubelerimiz Önizlemesi - AÇIK TEMA */}
                <section
                    id="branches-preview"
                    className={`${LIGHT_BG} py-28 md:py-36 px-6 flex flex-col justify-center items-center`}
                >
                    <motion.h2
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-extrabold mb-16 text-center text-gray-900 tracking-tight"
                    >
                        Bize En Yakın <span className={TEXT_COLOR}>Şubeniz</span>
                    </motion.h2>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        variants={containerVariants}
                        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl place-items-stretch"
                    >
                        {siteConfig.branches.slice(0, 3).map((branch, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)" }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                className="bg-white w-full p-8 rounded-xl shadow-lg border-t-4 border-indigo-600 flex flex-col justify-between text-left text-gray-900 transition duration-300 min-h-[250px]"
                            >
                                <h3 className="text-2xl font-bold mb-6 text-gray-900 border-b border-gray-100 pb-3">
                                    {branch.name}
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start text-gray-600">
                                        <MapPin size={20} className={`mr-4 mt-1 flex-shrink-0 ${TEXT_COLOR}`} />
                                        <p className="text-base leading-snug">{branch.address}</p>
                                    </div>
                                    <div className="flex items-center text-gray-900 pt-3 border-t border-gray-100">
                                        <Phone size={20} className={`mr-4 flex-shrink-0 ${TEXT_COLOR}`} />
                                        <p className="text-lg font-bold tracking-wider">{branch.phone}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* 4. BÖLÜM: Harita */}
                <div className="w-full h-[60vh] relative">
                    <iframe
                        // src güncellendi: Ünlü Sokak, Bulgurlu, Üsküdar
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1502.946453915729!2d29.07436040856002!3d41.01599819443714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac7908c62c451%3A0x867499696b01b63e!2zX21hcHMubWFwcy51cmwl!5e0!3m2!1str!2str!4v1714777558667!5m2!1str!2str"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Ünlü Sokak, Üsküdar Harita"
                    ></iframe>
                </div>
            </main>

            {/* Footer - KOYU TEMA */}
            <Footer className={DARK_BG} />
            <ChatBubble />
        </div>
    );
}







