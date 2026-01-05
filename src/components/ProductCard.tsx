"use client";

import Image from "next/image";
import { Product } from "@/data/products/products";
import { Heart, Eye } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  // Hàm định dạng tiền Việt Nam
  const formatPriceVND = (price: number): string => {
    return price.toLocaleString("vi-VN", {
      style: "currency",
      currency: "VND",
      // Nếu muốn bỏ ký hiệu ₫ và chỉ giữ "VND" ở cuối thì dùng cách dưới
      // minimumFractionDigits: 0,
      // maximumFractionDigits: 0,
    });
    // Hoặc cách thủ công hơn nếu muốn kiểm soát hoàn toàn:
    // return `${price.toLocaleString('vi-VN')} VND`;
  };

  // Nếu bạn muốn hiển thị dạng "1.234.567 VND" (không có ký hiệu ₫)
  const formatPriceVNDManual = (price: number): string => {
    return `${price.toLocaleString("vi-VN")} VND`;
  };

  return (
    <div className="group relative bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col h-full border border-teal-50">
      {/* Container ảnh */}
      <div className="relative aspect-square overflow-hidden bg-white p-2">
        {/* Wrapper zoom */}
        <div className="relative w-full h-full overflow-hidden rounded-lg">
          <Image
            src={product.images[0] || "/placeholder.jpg"}
            alt={product.name}
            fill
            className="object-cover object-center drop-shadow-md transition-transform duration-500 ease-out group-hover:scale-110 origin-center rounded-lg"
          />
        </div>

        {/* Các icon action - góc trên phải */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-3">
          {/* Icon trái tim - luôn hiển thị */}
          <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition">
            <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition" />
          </button>

          {/* Icon con mắt - chỉ hiện khi hover */}
          <div className="overflow-hidden">
            <button
              onClick={() => {
                alert(`Quick View: ${product.name}`);
              }}
              className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
            >
              <Eye className="w-5 h-5 text-gray-600 hover:text-teal-600 transition" />
            </button>
          </div>
        </div>
      </div>

      {/* Nội dung */}
      <div className="px-4 pt-3 pb-5 flex flex-col flex-grow">
        <div>
          <p className="text-xs text-teal-600 font-medium">10$ Toys</p>

          <h3 className="mt-1 text-base font-bold text-teal-800 line-clamp-2 leading-tight">
            {product.name}
          </h3>
        </div>

        <div className="mt-3">
          <p className="text-xl font-bold text-teal-500">
            {/* Chọn một trong hai cách dưới đây */}

            {/* Cách 1: Dùng toLocaleString với currency (hiển thị ₫) */}
            {/* {formatPriceVND(product.price)} */}

            {/* Cách 2: Hiển thị dạng "1.234.567 VND" (phổ biến hơn trong web Việt Nam) */}
            {formatPriceVNDManual(product.price)}
          </p>
        </div>
      </div>
    </div>
  );
}
