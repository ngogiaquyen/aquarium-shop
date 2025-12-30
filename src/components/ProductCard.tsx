// components/ProductCard.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/app/store/cartStore';
import { Product } from '@/data/products/products';
import { motion } from 'framer-motion';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images[0],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      {product.badge && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className={`absolute top-3 left-3 z-10 px-3 py-1 text-xs font-bold text-white rounded-full ${
            product.badge === 'Hot' ? 'bg-red-500' :
            product.badge === 'New' ? 'bg-green-500' : 'bg-orange-500'
          }`}
        >
          {product.badge}
        </motion.span>
      )}

      <Link href={`/products/${product.id}`}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          className="aspect-square relative overflow-hidden bg-gray-100"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
          />
        </motion.div>
      </Link>

      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-lg text-gray-800 hover:text-blue-600 line-clamp-2 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-2xl font-bold text-blue-700">
            {product.price.toLocaleString('vi-VN')} ₫
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition"
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}