// components/HeroCarousel.tsx
'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';
import Link from 'next/link';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const slides = [
  {
    title: 'Bể Thủy Sinh Cao Cấp',
    subtitle: 'Thiết kế tự nhiên - Đẹp lung linh như đại dương',
    buttonText: 'Xem sản phẩm',
    buttonLink: '/products?category=cay-thuy-sinh',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&h=1080&fit=crop&q=80',
  },
  {
    title: 'Cá Rồng Phong Thủy',
    subtitle: 'Kim Long Quá Bối - Mang tài lộc thịnh vượng',
    buttonText: 'Khám phá ngay',
    buttonLink: '/products?category=ca-rong',
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=1920&h=1080&fit=crop&q=80',
  },
  {
    title: 'Cá Dĩa Đẹp Mê Hồn',
    subtitle: 'Màu sắc rực rỡ - Nữ hoàng của bể cá',
    buttonText: 'Xem bộ sưu tập',
    buttonLink: '/products?category=ca-dia',
    image: 'https://images.unsplash.com/photo-1520637836862-4d197d17c93a?w=1920&h=1080&fit=crop&q=80',
  },
  {
    title: 'Cá Koi Nhật Bản Chính Hiệu',
    subtitle: 'Size lớn - Màu sắc chuẩn Nhật',
    buttonText: 'Mua ngay',
    buttonLink: '/products?category=ca-koi',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&h=1080&fit=crop&q=80',
  },
  {
    title: 'Cây Thủy Sinh Xanh Mướt',
    subtitle: 'Trân Châu, Rong Đuôi Chó, Java Moss...',
    buttonText: 'Chọn cây đẹp',
    buttonLink: '/products?category=cay-thuy-sinh',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&h=1080&fit=crop&q=80',
  },
];

export default function HeroCarousel() {
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        pagination={{ clickable: true }}
        navigation={true}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0} // chỉ ưu tiên ảnh đầu
                className="object-cover brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

              <div className="absolute left-0 top-1/2 -translate-y-1/2 pl-8 md:pl-16 max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                  {slide.title}
                </h2>
                <p className="text-xl md:text-3xl text-white mb-8 drop-shadow-md">
                  {slide.subtitle}
                </p>
                <Link
                  href={slide.buttonLink}
                  className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
                >
                  {slide.buttonText}
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}