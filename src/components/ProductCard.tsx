import Image from 'next/image';
import { Product } from '@/data/products/products';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Hình ảnh cố định tỷ lệ vuông */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <Image
          src={product.images[0] || '/placeholder.jpg'}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {product.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-red-500 text-white px-3 py-1 text-xs font-bold rounded-full uppercase">
              {product.badge}
            </span>
          </div>
        )}
      </div>

      {/* Nội dung */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="font-semibold text-gray-900 line-clamp-2 leading-tight min-h-[3rem]">
            {product.name}
          </h3>
          {product.description && (
            <p className="text-sm text-gray-600 mt-2 line-clamp-2">
              {product.description}
            </p>
          )}
        </div>

        <div className="mt-4">
          <p className="text-xl font-bold text-blue-600">
            {new Intl.NumberFormat('vi-VN').format(product.price)}₫
          </p>
        </div>
      </div>
    </div>
  );
}