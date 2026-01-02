'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const heroImages = [
  'https://cdn.shopify.com/s/files/1/1167/8568/files/DSC00042_600x600.jpg?v=1693446153',
  'https://pet-health-content-media.chewy.com/wp-content/uploads/2025/04/16142251/202503bec-202410tropical-fish-1024x615.jpg',
  'https://www.thesprucepets.com/thmb/nvk6ybJYRtlUZ63XMtcXwkO2PAg=/2121x0/filters:no_upscale():strip_icc()/GettyImages-952010456-6026cd9dab4d4194ad0f568606fe6cbf.jpg',
];

interface HeroBannerProps {
  brandName?: string;
  brandTagline?: string;
}

export default function HeroBanner({ brandName = 'Thế Giới Cá Cảnh', brandTagline = 'Nơi hội tụ những chú cá đẹp nhất' }: HeroBannerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-96 md:h-screen max-h-screen overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <Image src={heroImages[currentSlide]} alt="Cá cảnh đẹp" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`w-3 h-3 rounded-full transition ${i === currentSlide ? 'bg-white w-8' : 'bg-white/50'}`}
          />
        ))}
      </div>

      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">{brandName}</h1>
        <p className="text-xl md:text-2xl">{brandTagline}</p>
      </div>
    </section>
  );
}