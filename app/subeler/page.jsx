"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/siteConfig";
import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react"; 

// 💡 KURUMSAL/MODERN RENK PALETİ
const PRIMARY_COLOR = "bg-indigo-600";
const TEXT_COLOR = "text-indigo-600";
const DARK_BG = "bg-slate-900"; 

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function BranchesPage() {
    return (
        <>
            <Navbar />
            <section
                id="branches"
                className="bg-gray-50 py-28 md:py-32 px-6 flex flex-col items-center min-h-screen"
            >
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-extrabold mb-16 text-center text-gray-900 tracking-tight"
                >
                    Tüm <span className={TEXT_COLOR}>Şubelerimiz</span>
                </motion.h2>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={containerVariants}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl"
                >
                    {siteConfig.branches.map((branch, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ scale: 1.02, boxShadow: "0 15px 25px rgba(0,0,0,0.1)" }}
                            transition={{ type: "spring", stiffness: 300, damping: 18 }}
                            className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-indigo-600 flex flex-col items-start text-left transition-all duration-300 min-h-[220px]"
                        >
                            <h3 className="text-2xl font-bold mb-4 text-gray-900">{branch.name}</h3>
                            <div className="space-y-3 mt-auto"> {/* Alt kısma hizalamak için */}
                                <div className="flex items-start text-gray-600">
                                    <MapPin size={20} className={`mr-3 flex-shrink-0 ${TEXT_COLOR}`} />
                                    <p className="text-base">{branch.address}</p>
                                </div>
                                <div className="flex items-center text-gray-900 pt-3 border-t border-gray-100">
                                    <Phone size={20} className={`mr-3 flex-shrink-0 ${TEXT_COLOR}`} />
                                    <p className="text-lg font-semibold tracking-wider">{branch.phone}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            <Footer className={DARK_BG} />
        </>
    );
}