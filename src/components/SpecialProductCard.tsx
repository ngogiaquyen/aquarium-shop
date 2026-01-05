"use client";

import Image from "next/image";
import { Product } from "@/data/products/products";

export default function SpecialProductCard({ product }: { product: Product }) {
  const formatPrice = (price: number): string => {
    return `$${price.toFixed(2)}`;
  };

  return (
    <div className="flex items-center gap-5 py-2"> {/* Giảm padding, bỏ hết border/shadow */}
      {/* Ảnh sản phẩm - nhỏ hơn, bo tròn */}
      <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden rounded-xl bg-gray-50">
        <Image
          src={product.images[0] || "/placeholder.jpg"}
          alt={product.name}
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Nội dung bên phải */}
      <div className="flex-1 min-w-0"> {/* min-w-0 để tránh tràn tên dài */}
        {/* Danh mục */}
        <p className="text-sm text-gray-500">
          {product.category || "Aquarium Toys & Plush"}
        </p>

        {/* Tên sản phẩm */}
        <h3 className="mt-1 text-lg font-bold text-teal-900 leading-tight">
          {product.name}
        </h3>

        {/* Giá */}
        <div className="mt-3">
          <span className="text-xl font-bold text-teal-600">
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </div>
  );
}