"use client";

import { siteConfig } from "@/config/siteConfig";
import { HiLocationMarker, HiPhone, HiOutlineMail } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-100 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Hakkımızda */}
        <div className="flex flex-col">
          <h3 className="text-xl font-bold mb-4">{siteConfig.companyName}</h3>
          <p className="text-gray-400">{siteConfig.slogan}</p>
        </div>

        {/* Hizmetler */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold mb-4">Hizmetlerimiz</h3>
          <ul className="space-y-2 text-gray-400">
            {siteConfig.services.map((service, idx) => (
              <li
                key={idx}
                className="hover:text-blue-500 transition-colors cursor-pointer"
              >
                {service.title}
              </li>
            ))}
          </ul>
        </div>

        {/* İletişim */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold mb-4">İletişim</h3>
          <p className="flex items-center text-gray-400 gap-2 hover:text-blue-500 transition-colors">
            <HiLocationMarker className="text-blue-500" /> Örnek Teknoloji A.Ş., Barbaros Mah. No:123, İstanbul
          </p>
          <p className="flex items-center text-gray-400 gap-2 hover:text-blue-500 transition-colors">
            <HiPhone className="text-blue-500" /> +90 212 345 67 89
          </p>
          <p className="flex items-center text-gray-400 gap-2 hover:text-blue-500 transition-colors">
            <HiOutlineMail className="text-blue-500" /> info@ornekteknoloji.com
          </p>
        </div>

        {/* Şubeler / Konum */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold mb-4">Şubeler</h3>
          {siteConfig.branches.map((branch, idx) => (
            <p
              key={idx}
              className="flex items-center text-gray-400 gap-2 hover:text-blue-500 transition-colors"
            >
              <HiLocationMarker className="text-blue-500" /> {branch.location}
            </p>
          ))}
        </div>
      </div>

      <div className="text-center text-gray-500 mt-8 text-sm">
        © {new Date().getFullYear()} {siteConfig.companyName}. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}







