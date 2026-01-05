// app/products/[id]/page.tsx
'use client';

import { useParams } from 'next/navigation';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { useEffect, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { Plus, Minus } from 'lucide-react';
import { Swiper as SwiperType } from 'swiper/types'; // Thêm dòng này

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { useCart } from '@/app/store/cartStore';
import { Product } from '@/data/products/products';
import Link from 'next/link';

export default function ProductDetailPage() {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  const { addItem } = useCart();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/admin/products');
        if (!res.ok) throw new Error('Failed to load product');
        const data = await res.json();
        const mapped: Product[] = data.map((row: { id: number; name: string; price: number; category: string | null; description: string | null; image: string | null; badge: 'Hot' | 'New' | 'Sale' | null }) => ({
          id: String(row.id),
          name: row.name,
          price: Number(row.price),
          category: row.category ?? 'unknown',
          description: row.description ?? '',
          detailedDescription: '',
          specs: [],
          images: [row.image || 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&h=800&fit=crop&q=80'],
          badge: row.badge ?? undefined,
        }));

        const current = mapped.find((p) => p.id === id);
        setProduct(current || null);
        if (current) {
          setRelatedProducts(mapped.filter((p) => p.category === current.category && p.id !== current.id).slice(0, 4));
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  if (!loading && !product) {
    notFound();
  }

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: quantity,
    });
    // Vì addItem đã xử lý tăng quantity nếu tồn tại
  };

  if (loading || !product) {
    return (
      <div className="container mx-auto px-4 content-max-width py-16 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto" />
        <p className="mt-4 text-gray-600">Đang tải sản phẩm...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 content-max-width py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          {/* Main Image */}
          <div className="mb-4 rounded-xl overflow-hidden">
            <Swiper
              loop={true}
              spaceBetween={10}
              navigation={true}
              thumbs={{ swiper: thumbsSwiper }}
              modules={[FreeMode, Navigation, Thumbs]}
              className="h-[500px]"
            >
              {product.images.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <div className="relative w-full h-full">
                    <Image
                      src={img}
                      alt={`${product.name} - ảnh ${idx + 1}`}
                      fill
                      className="object-cover rounded-xl"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Thumbnails */}
          <Swiper
            onSwiper={setThumbsSwiper}
            loop={true}
            spaceBetween={10}
            slidesPerView={4}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="h-32"
          >
            {product.images.map((img, idx) => (
              <SwiperSlide key={idx}>
                <div className="relative w-full h-full cursor-pointer">
                  <Image
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    className="object-cover rounded-lg border-2 border-gray-200"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Info */}
        <div>
          {product.badge && (
            <span className={`inline-block px-4 py-2 text-sm font-bold text-white rounded-full mb-4 ${
              product.badge === 'Hot' ? 'bg-red-500' : product.badge === 'New' ? 'bg-green-500' : 'bg-orange-500'
            }`}>
              {product.badge}
            </span>
          )}

          <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>

          <p className="text-3xl font-bold text-blue-700 mb-6">
            {product.price.toLocaleString('vi-VN')} ₫
          </p>

          <p className="text-gray-700 mb-8 leading-relaxed">{product.description}</p>

          {/* Quantity & Add to Cart */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex items-center gap-6">
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-gray-100"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="px-6 py-3 font-bold text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-gray-100"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-gray-200 text-gray-800 py-4 rounded-lg text-xl font-bold hover:bg-gray-300 transition"
              >
                Thêm vào giỏ hàng
              </button>
              <Link
                href="/checkout"
                onClick={() => {
                  handleAddToCart();
                }}
                className="flex-1 bg-blue-600 text-white py-4 rounded-lg text-xl font-bold hover:bg-blue-700 transition text-center"
              >
                Mua ngay
              </Link>
            </div>
          </div>

          {/* Tabs đơn giản */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-semibold mb-4">Thông tin chi tiết</h2>
            <div className="prose max-w-none text-gray-700 whitespace-pre-line">
              {product.description || 'Thông tin chi tiết đang được cập nhật.'}
            </div>
          </div>
        </div>
      </div>

      {/* Sản phẩm liên quan */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-10">Sản phẩm liên quan</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}