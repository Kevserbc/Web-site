"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '@/config/siteConfig';

// 💡 KURUMSAL/MODERN RENK PALETİ
const PRIMARY_COLOR = "bg-indigo-600";
const DARK_BG = "bg-slate-900"; // Navigasyonun scroll sonrası koyu arka planı

const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Kaydırmada arka plan rengini değiştirme efekti
    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [scrolled]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // Navbar'ın görünüm sınıfı
    const navbarClass = scrolled || isMenuOpen
        ? `${DARK_BG} shadow-xl border-b border-indigo-600/50`
        : `bg-white/95 backdrop-blur-sm border-b border-gray-100/50`; // Kaydırılmazsa hafif beyaz arka plan

    // Menü öğelerinin rengi
    const menuTextColor = scrolled || isMenuOpen
        ? `text-gray-300` // Koyu arka planda açık gri metin
        : `text-gray-700`; // Açık arka planda koyu gri metin

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navbarClass}`}
        >
            <nav className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex justify-between items-center">
                {/* Logo / Şirket Adı */}
                <Link href="/" onClick={() => setIsMenuOpen(false)}>
                    <motion.div 
                        initial="hidden" 
                        animate="visible" 
                        variants={linkVariants}
                        // Logo rengi her zaman kontrast sağlamalı
                        className={`text-2xl font-extrabold tracking-wider ${scrolled ? 'text-white' : 'text-gray-900'}`}
                    >
                        {siteConfig.companyName.split(' ')[0]}<span className="text-indigo-600">.</span>
                    </motion.div>
                </Link>

                {/* Desktop Menü */}
                <div className="hidden md:flex space-x-8 items-center">
                    {siteConfig.menu.map((item, index) => (
                        <motion.div key={item.name} custom={index} variants={linkVariants}>
                            <Link 
                                href={item.link} 
                                // Adaptif renk burada uygulanıyor
                                className={`${menuTextColor} hover:text-indigo-500 transition-colors font-medium text-lg`}
                            >
                                {item.name}
                            </Link>
                        </motion.div>
                    ))}
                    <motion.a
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                        href="https://wa.me/905354097233?text=Merhaba,%20teklif%20almak%20istiyorum." 
                        className={`${PRIMARY_COLOR} hover:bg-indigo-700 text-white px-5 py-2 rounded-full font-semibold shadow-lg shadow-indigo-500/50 transition-all duration-300`}
                    >
                        Teklif Al
                    </motion.a>
                </div>

                {/* Mobil Menü Butonu */}
                <button
                    onClick={toggleMenu}
                    // Buton rengi de adaptif
                    className={`md:hidden p-2 rounded-md transition-colors hover:bg-indigo-600 z-50 ${scrolled ? 'text-white' : 'text-gray-700 hover:text-white'}`}
                    aria-label="Toggle Menu"
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </nav>

            {/* Mobil Açılır Menü (Koyu Arkaplan) */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, type: 'tween' }}
                        className={`${DARK_BG} md:hidden shadow-lg border-t border-indigo-600/50`}
                    >
                        <ul className="flex flex-col space-y-3 p-6">
                            {siteConfig.menu.map((item, index) => (
                                <motion.li
                                    key={item.name}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 * index }}
                                >
                                    <Link 
                                        href={item.link} 
                                        onClick={toggleMenu}
                                        // Mobil menü koyu olduğu için metin rengi her zaman açık
                                        className="block text-gray-300 py-3 pl-2 text-xl font-medium border-l-4 border-transparent hover:border-indigo-600 hover:text-white transition-all duration-200"
                                    >
                                        {item.name}
                                    </Link>
                                </motion.li>
                            ))}
                            {/* ... (Buton kısmı aynı kaldı) ... */}
                            <motion.li
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.1 * siteConfig.menu.length }}
                                className="pt-4"
                            >
                                <a
                                    href="/contact"
                                    onClick={toggleMenu}
                                    className={`w-full text-center block ${PRIMARY_COLOR} hover:bg-indigo-700 text-white px-5 py-3 rounded-lg font-semibold transition-colors`}
                                >
                                    Teklif İsteği
                                </a>
                            </motion.li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}

