'use client';

import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { useEffect, useMemo, useState } from 'react';
import { Product } from '@/data/products/products';
import { DbProduct, DbCategory } from '@/types/database';
import { Filter, X, Fish } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSiteConfig } from '@/app/store/siteConfigStore';

type Category = {
  id: number;
  name: string;
  slug: string;
};

const priceRanges = [
  { label: 'Tất cả giá', min: 0, max: Infinity },
  { label: 'Dưới 500.000₫', min: 0, max: 500000 },
  { label: '500.000₫ - 2.000.000₫', min: 500000, max: 2000000 },
  { label: '2.000.000₫ - 10.000.000₫', min: 2000000, max: 10000000 },
  { label: 'Trên 10.000.000₫', min: 10000000, max: Infinity },
];

export default function HomePage() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get('category') || 'all';
  const urlMinPrice = Number(searchParams.get('minPrice')) || 0;
  const urlMaxPrice = Number(searchParams.get('maxPrice')) || Infinity;

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [selectedPrice, setSelectedPrice] = useState({ min: urlMinPrice, max: urlMaxPrice });
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [showLoadingBanner, setShowLoadingBanner] = useState(true);
  const { config } = useSiteConfig();

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load products
        const productsRes = await fetch('/api/admin/products');
        if (productsRes.ok) {
          const data = await productsRes.json() as DbProduct[];
          const mapped: Product[] = data.map((row) => ({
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
          setAllProducts(mapped);
        }

        // Load categories
        const categoriesRes = await fetch('/api/categories');
        if (categoriesRes.ok) {
          const categoriesData = await categoriesRes.json() as DbCategory[];
          setCategories(categoriesData);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Hide loading banner after animation completes
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoadingBanner(false);
    }, 3000); // 3 seconds for loading animation

    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) => {
      const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchPrice = p.price >= selectedPrice.min && p.price <= selectedPrice.max;
      return matchCategory && matchPrice;
    });
  }, [allProducts, selectedCategory, selectedPrice]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== 'all') count++;
    if (selectedPrice.min !== 0 || selectedPrice.max !== Infinity) count++;
    return count;
  }, [selectedCategory, selectedPrice]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Loading Banner */}
      <AnimatePresence>
        {showLoadingBanner && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[9999] bg-gradient-to-br from-blue-600 via-teal-600 to-cyan-700 flex items-center justify-center"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  type: 'spring',
                  stiffness: 200,
                  damping: 15,
                  delay: 0.2
                }}
                className="mb-8"
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
                    scale: { duration: 1, repeat: Infinity, repeatDelay: 0.5 }
                  }}
                  className="w-24 h-24 mx-auto rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-4 border-white/30"
                >
                  <Fish className="w-12 h-12 text-white" />
                </motion.div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-4xl md:text-6xl font-bold text-white mb-4"
              >
                {config.brandName}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-xl md:text-2xl text-blue-100 mb-8"
              >
                {config.brandTagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="flex items-center justify-center gap-2"
              >
                {[0, 1, 2].map((index) => (
                  <motion.div
                    key={index}
                    className="w-3 h-3 rounded-full bg-white"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  />
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8 w-64 mx-auto h-1 bg-white/20 rounded-full overflow-hidden"
              >
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.5, ease: 'easeInOut' }}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content - Only show after loading banner */}
      {!showLoadingBanner && (
        <>
          {/* Hero Section
          
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-teal-600 to-cyan-700 text-white"
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Chuyên nghiệp & Uy tín</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            >
              Khám phá thế giới
              <br />
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent"
              >
                thủy sinh
              </motion.span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-blue-100 mb-8 font-light max-w-2xl mx-auto"
            >
              Cá khỏe mạnh, cây tươi tốt, phụ kiện chất lượng
              <br />
              Ship toàn quốc, đảm bảo chất lượng
            </motion.p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </motion.section>
          */}


      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="container mx-auto px-3 py-4"
      >
        {/* Header with Filter Toggle */}
        <div className="flex items-center justify-between mb-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">
              Sản phẩm nổi bật
            </h2>
            <p className="text-sm text-gray-600">
              {loading ? 'Đang tải...' : `${filteredProducts.length} sản phẩm`}
            </p>
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowMobileFilter(!showMobileFilter)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition"
          >
            <Filter className="w-5 h-5" />
            <span>Lọc</span>
            {activeFiltersCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full"
              >
                {activeFiltersCount}
              </motion.span>
            )}
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Sidebar Filter - Desktop */}
          <aside className="hidden lg:block lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-white rounded-xl shadow-lg p-4 sticky top-20 border border-gray-100"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-gray-900">Lọc sản phẩm</h3>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedPrice({ min: 0, max: Infinity });
                    }}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Xóa tất cả
                  </button>
                )}
              </div>

              {/* Filter loại */}
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 bg-gradient-to-b from-blue-600 to-teal-600 rounded-full"></span>
                  Danh mục
                </h4>
                <div className="space-y-1.5">
                  <label className="flex items-center p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition text-sm">
                    <input
                      type="radio"
                      name="category"
                      value="all"
                      checked={selectedCategory === 'all'}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="mr-3 w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-medium text-gray-700">Tất cả sản phẩm</span>
                  </label>
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition text-sm">
                      <input
                        type="radio"
                        name="category"
                        value={cat.slug}
                        checked={selectedCategory === cat.slug}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="mr-2 w-3.5 h-3.5 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-gray-700">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Filter giá */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 bg-gradient-to-b from-blue-600 to-teal-600 rounded-full"></span>
                  Khoảng giá
                </h4>
                <div className="space-y-1.5">
                  {priceRanges.map((range, idx) => (
                    <label key={idx} className="flex items-center p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition text-sm">
                      <input
                        type="radio"
                        name="price"
                        checked={selectedPrice.min === range.min && selectedPrice.max === range.max}
                        onChange={() => setSelectedPrice({ min: range.min, max: range.max })}
                        className="mr-2 w-3.5 h-3.5 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-gray-700">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </motion.div>
          </aside>

          {/* Mobile Filter Overlay */}
          <AnimatePresence>
            {showMobileFilter && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-50 lg:hidden"
                onClick={() => setShowMobileFilter(false)}
              >
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25 }}
                  className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Lọc sản phẩm</h3>
                    <button
                      onClick={() => setShowMobileFilter(false)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  {/* Same filter content as desktop */}
                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-4">Danh mục</h4>
                    <div className="space-y-2">
                      <label className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="radio"
                          name="category-mobile"
                          value="all"
                          checked={selectedCategory === 'all'}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="mr-3"
                        />
                        <span>Tất cả sản phẩm</span>
                      </label>
                      {categories.map((cat) => (
                        <label key={cat.id} className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="radio"
                            name="category-mobile"
                            value={cat.slug}
                            checked={selectedCategory === cat.slug}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="mr-3"
                          />
                          <span>{cat.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Khoảng giá</h4>
                    <div className="space-y-2">
                      {priceRanges.map((range, idx) => (
                        <label key={idx} className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="radio"
                            name="price-mobile"
                            checked={selectedPrice.min === range.min && selectedPrice.max === range.max}
                            onChange={() => setSelectedPrice({ min: range.min, max: range.max })}
                            className="mr-3"
                          />
                          <span>{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
                <p className="text-gray-600">Đang tải sản phẩm...</p>
              </div>
            ) : (
              <>
                {filteredProducts.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Filter className="w-12 h-12 text-gray-400" />
                    </div>
                    <p className="text-xl text-gray-600 mb-2">Không tìm thấy sản phẩm nào</p>
                    <p className="text-gray-500 mb-6">Thử thay đổi bộ lọc của bạn</p>
                    <button
                      onClick={() => {
                        setSelectedCategory('all');
                        setSelectedPrice({ min: 0, max: Infinity });
                      }}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                    >
                      Xóa tất cả bộ lọc
                    </button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3"
                  >
                    {filteredProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index, duration: 0.3 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </>
            )}
          </div>
        </div>
      </motion.div>
        </>
      )}
    </div>
  );
}

