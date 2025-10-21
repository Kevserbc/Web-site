"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero() {
  const slides = siteConfig.heroSlides;
  const [current, setCurrent] = useState(0);

  // Otomatik geçiş (4 saniyede bir)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center px-6"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            {slides[current].title}
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            {slides[current].description}
          </p>
          <Link
            href={slides[current].buttonLink}
            className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
          >
            {slides[current].buttonText}
          </Link>
        </motion.div>
      </AnimatePresence>

      {/* Slider göstergeleri */}
      <div className="absolute bottom-8 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              current === index ? "bg-blue-600" : "bg-gray-300"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
}
