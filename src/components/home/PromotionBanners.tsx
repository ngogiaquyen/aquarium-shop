"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function PromotionBanners() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="content-max-width mx-auto px-4">
        {/* Grid 1 hoặc 2 cột tùy màn hình */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Banner 1: Halloween Day Toy Set → Chuyển thành Cá Cảnh & Phụ Kiện */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-100 to-teal-200 h-80 md:h-96 flex items-center">
            {/* Background image nhẹ (có thể thay bằng ảnh cá/bể) */}
            <div className="absolute inset-0 opacity-20">
              <Image
                src="/images/aquarium-bg1.jpg" // thay bằng ảnh thật của bạn
                alt="Aquarium background"
                fill
                className="object-cover"
              />
            </div>

            <div className="relative z-10 px-8 md:px-12 max-w-md">
              <h3 className="text-3xl md:text-4xl font-bold text-teal-900">
                Bộ Sưu Tập
                <br />
                Cá Cảnh Đẹp
              </h3>
              <p className="mt-4 text-teal-800 text-lg">
                Khám phá các giống cá Koi, Neon, Bảy Màu hot nhất 2026!
              </p>
              <button className="mt-8 inline-flex items-center gap-3 px-8 py-4 bg-teal-900 text-white font-medium rounded-full hover:bg-teal-800 transition">
                Xem Bộ Sưu Tập
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Hình ảnh nhỏ trang trí góc dưới (tùy chọn) */}
            <div className="absolute bottom-0 right-8 w-32 h-32 md:w-40 md:h-40">
              <Image
                src="/images/fish-decoration.png" // ảnh cá nhỏ trang trí
                alt="Cá cảnh"
                width={160}
                height={160}
                className="object-contain drop-shadow-lg"
              />
            </div>
          </div>

          {/* Banner 2: Children Day → Chuyển thành Cây Thủy Sinh & Bể Cá */}
          <div className="relative overflow-hidden rounded-3xl bg-white h-80 md:h-96 flex items-center shadow-lg">
            {/* Ảnh chính: cây thủy sinh + bể cá + đồ chơi */}
            <div className="absolute inset-0">
              <Image
                src="/images/aquascape-sloth.jpg" // thay bằng ảnh bể thủy sinh đẹp (có cây, đá, cá...)
                alt="Bể thủy sinh đẹp"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Overlay tối nhẹ để chữ nổi bật */}
            <div className="absolute inset-0 bg-black/20"></div>

            <div className="relative z-10 px-8 md:px-12 max-w-md">
              <h3 className="text-3xl md:text-4xl font-bold text-white drop-shadow-md">
                Cây Thủy Sinh
                <br />
                & Bể Cá Cao Cấp
              </h3>
              <p className="mt-4 text-white text-lg drop-shadow-md">
                Giảm 15% toàn bộ cây thủy sinh, layout và phụ kiện trang trí bể!
              </p>
              <button className="mt-8 inline-flex items-center gap-3 px-8 py-4 bg-white/90 text-teal-900 font-medium rounded-full hover:bg-white transition backdrop-blur-sm">
                Xem Bộ Sưu Tập
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}