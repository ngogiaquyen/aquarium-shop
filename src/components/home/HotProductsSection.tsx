'use client';

import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/data/products/products';

interface HotProductsSectionProps {
  products: Product[];
}

export default function HotProductsSection({ products }: HotProductsSectionProps) {
  const hotProducts = products.filter(p => p.badge === 'Hot' || p.badge === 'New').slice(0, 8);

  return (
    <section className="py-6">
      <div className="container mx-auto px-4 content-max-width">
        <h2 className="text-3xl font-bold text-left mb-10">Sản Phẩm Nổi Bật</h2>
        {hotProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {hotProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600">Chưa có sản phẩm hot nào.</p>
        )}
      </div>
    </section>
  );
}