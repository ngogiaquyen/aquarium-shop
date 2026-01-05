"use client";

import { ArrowRight } from "lucide-react";
import ProductCardDeal from "../ProductCardDeal";
import { Product } from "@/data/products/products";

export default function DealOfTheDaySection({ products }: { products: Product[] }) {
  console.log(products);

  return (
    <section className="py-12 bg-orange-50/30">
      <div className="content-max-width mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-teal-800">
            Deal of The Day
          </h2>
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-teal-600 text-teal-600 font-medium rounded-full hover:bg-teal-600 hover:text-white transition">
            Explore all
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Grid 2 cột */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product) => (
            <ProductCardDeal key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}