"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const heroImages = [
  "https://cdn.mos.cms.futurecdn.net/Yp7pmDouYbbAbDfpuUczvV.jpg",
  "https://cdn.shopify.com/s/files/1/0311/3149/files/discus.jpg?v=1682104559",
  "https://static.vecteezy.com/system/resources/previews/001/259/678/large_2x/close-up-of-a-colorful-betta-fish-free-photo.jpg",
  "https://cdn.shopify.com/s/files/1/0311/3149/files/shutterstock_96677104.jpg?v=1584639688",
  "https://kb.rspca.org.au/assets/Images/aquarium-goldfish.jpg",
  "https://microbelift.com/wp-content/uploads/pond.jpg",
];

interface HeroBannerProps {
  brandName?: string;
  tagline?: string;
  subTagline?: string;
  ctaText?: string;
  promoText?: string;
}

export default function HeroBanner({
  brandName = "Thế Giới Cá Cảnh",
  tagline = "Khám Phá Những Chú Cá Đẹp Nhất",
  subTagline = "Đa dạng giống cá cảnh nhập khẩu, khỏe mạnh, màu sắc rực rỡ. Mang cả đại dương thu nhỏ về nhà bạn.",
  ctaText = "Xem Ngay",
  promoText = "Miễn phí vận chuyển đơn hàng từ 250.000đ",
}: HeroBannerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="p-6">
      <div className="relative h-[500px] md:h-[650px] lg:h-[500px] overflow-hidden rounded-3xl">
        {/* Slider ảnh nền */}
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <Image
              src={heroImages[currentSlide]}
              alt="Cá cảnh đẹp"
              fill
              className="object-cover brightness-75"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Nền orange ấm áp với hiệu ứng sóng mềm mại */}
        <div className="absolute inset-0 bg-orange-500/85 rounded-3xl">
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1440 700"
            preserveAspectRatio="none"
          >
            <path
              fill="#fbbf24"
              opacity="0.5"
              d="M0,250 Q360,150 720,200 T1440,250 L1440,700 L0,700 Z"
            />
            <path
              fill="#f97316"
              opacity="0.4"
              d="M0,350 Q480,250 960,300 T1440,350 L1440,700 L0,700 Z"
            />
          </svg>
        </div>

        {/* Nội dung chính - căn TRÁI */}
        <div className="relative h-full flex flex-col justify-center pl-8 pr-8 md:pl-16 lg:pl-24 content-max-width mx-auto">
          {/* Badge khuyến mãi */}
          <div className="mb-6 px-6 py-2.5 bg-yellow-300 text-orange-900 font-bold rounded-full shadow-2xl text-sm md:text-base flex self-start ">
            {promoText}
          </div>

          {/* Tiêu đề chính - nhỏ hơn */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-2xl max-w-4xl">
            {tagline}
          </h1>

          {/* Mô tả phụ - nhỏ hơn */}
          <p className="text-base md:text-lg lg:text-xl text-white/90 max-w-3xl mb-10 drop-shadow-md">
            {subTagline}
          </p>

          {/* Nút CTA - nhỏ hơn */}
          <button className="px-8 py-4 bg-white text-orange-600 font-bold text-lg rounded-full shadow-2xl hover:shadow-orange-300/50 hover:scale-105 transition flex items-center gap-3 w-fit">
            {ctaText} <span className="text-2xl">→</span>
          </button>
        </div>

        {/* Dots chỉ slider - giữ ở giữa dưới */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === currentSlide ? "bg-white w-12" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}