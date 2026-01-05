"use client";

import { ArrowRight, Heart } from "lucide-react";
import ProductCardDeal from "../ProductCardDeal"; // Giữ nguyên card ngang bạn đã có
import { Product } from "@/data/products/products";
import ProductCard from "../ProductCard";
import SpecialProductCard from "../SpecialProductCard";

export default function SpecialHotDealSection({ specialProducts, hotDealProducts }: { specialProducts: Product[]; hotDealProducts: Product[] }) {
  return (
    <section className="py-12 bg-gray-50">
      <div className="content-max-width mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Bên trái: Special Items - Danh sách dọc các sản phẩm đặc biệt */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-teal-800 mb-6">Special Items</h2>
              
              <div className="space-y-0">
                {specialProducts.map((product) => (
                  <SpecialProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>

          {/* Bên phải: Hot Deal - Tiêu đề + Grid sản phẩm hot */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-teal-800">Hot Deal</h2>
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded-full hover:bg-teal-50 hover:border-teal-600 transition">
                Explore all
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Grid sản phẩm hot - 2 cột trên tablet, 3-4 cột trên desktop */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {hotDealProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}