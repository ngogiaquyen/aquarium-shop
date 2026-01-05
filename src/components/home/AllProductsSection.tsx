'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/data/products/products';

interface AllProductsSectionProps {
  products: Product[];
  categories: any[];
  loading: boolean;
}

const priceRanges = [
  { label: 'Tất cả giá', min: 0, max: Infinity },
  { label: 'Dưới 500.000₫', min: 0, max: 500000 },
  { label: '500.000₫ - 2.000.000₫', min: 500000, max: 2000000 },
  { label: '2.000.000₫ - 10.000.000₫', min: 2000000, max: 10000000 },
  { label: 'Trên 10.000.000₫', min: 10000000, max: Infinity },
];

export default function AllProductsSection({ products, loading }: AllProductsSectionProps) {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get('category') || 'all';
  const urlMinPrice = Number(searchParams.get('minPrice')) || 0;
  const urlMaxPrice = Number(searchParams.get('maxPrice')) || Infinity;

  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [selectedPrice, setSelectedPrice] = useState({ min: urlMinPrice, max: urlMaxPrice });

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchPrice = p.price >= selectedPrice.min && p.price <= selectedPrice.max;
      return matchCategory && matchPrice;
    });
  }, [products, selectedCategory, selectedPrice]);

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 content-max-width">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Tất Cả Sản Phẩm</h2>
            <p className="text-sm text-gray-600">{loading ? 'Đang tải...' : `${filteredProducts.length} sản phẩm`}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-4">
            {loading ? (
              <div className="text-center py-20">Đang tải sản phẩm...</div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20">Không tìm thấy sản phẩm nào...</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * (index % 12) }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}