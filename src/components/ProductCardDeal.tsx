"use client";

import Image from "next/image";
import { Heart, Share2, Eye, ArrowRight } from "lucide-react";
import { Product } from "@/data/products/products";

export default function ProductCardDeal({ product }: { product: Product }) {
  const formatPriceVND = (price: number): string => {
    return `${price.toLocaleString("vi-VN")} VND`;
  };

  // Giả sử product có thêm thuộc tính discount (number %) và oldPrice nếu cần
  // Nếu không có thì bạn có thể hard-code tạm như ví dụ
  const discount = product.discount || 33; // ví dụ 33%
  const oldPrice = product.oldPrice || product.price * 1.5; // tính tạm

  return (
    <div className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-row w-full max-w-2xl">
      {/* Badge giảm giá - góc trên trái */}
      {discount > 0 && (
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg">
            -{discount}%
          </span>
        </div>
      )}

      {/* Ảnh sản phẩm - bên trái */}
      <div className="relative w-64 h-64 flex-shrink-0 overflow-hidden bg-gray-50">
        <Image
          src={product.images[0] || "/placeholder.jpg"}
          alt={product.name}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
        />

        {/* Icons action trên ảnh (tùy chọn hover) - bỏ nếu muốn giống ảnh chính xác */}
        {/* <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
            <Heart className="w-5 h-5 text-gray-700" />
          </button>
          <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
            <Eye className="w-5 h-5 text-gray-700" />
          </button>
        </div> */}
      </div>

      {/* Nội dung - bên phải */}
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div>
          <p className="text-sm text-gray-500">5$ Toys, Fabric and Wool Toys</p>
          <h3 className="mt-2 text-lg font-bold text-gray-800">
            {product.name}
          </h3>

          {/* Giá */}
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-bold text-teal-600">
              {formatPriceVND(product.price)}
            </span>
            {discount > 0 && (
              <span className="text-lg text-gray-400 line-through">
                {formatPriceVND(oldPrice)}
              </span>
            )}
          </div>
        </div>

        {/* Icons action - nằm ngang dưới cùng bên phải (hiển thị luôn) */}
        <div className="mt-6 flex items-center justify-end gap-4">
          <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition">
            <Heart className="w-5 h-5 text-gray-700" />
          </button>
          <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition">
            <Share2 className="w-5 h-5 text-gray-700" /> {/* dùng Share2 thay cho refresh icon */}
          </button>
          <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition">
            <Eye className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>
    </div>
  );
}