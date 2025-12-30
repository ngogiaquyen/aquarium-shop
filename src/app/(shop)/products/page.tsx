// app/products/page.tsx
'use client';

import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { useEffect, useMemo, useState } from 'react';
import { Product } from '@/data/products/products';
import { DbProduct, DbCategory } from '@/types/database';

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

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get('category') || 'all';
  const urlMinPrice = Number(searchParams.get('minPrice')) || 0;
  const urlMaxPrice = Number(searchParams.get('maxPrice')) || Infinity;

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [selectedPrice, setSelectedPrice] = useState({ min: urlMinPrice, max: urlMaxPrice });

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load products
        const productsRes = await fetch('/api/admin/products');
        if (productsRes.ok) {
          const data = await productsRes.json();
          const mapped: Product[] = data.map((row: DbProduct) => ({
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
          const categoriesData = await categoriesRes.json();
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

  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) => {
      const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchPrice = p.price >= selectedPrice.min && p.price <= selectedPrice.max;
      return matchCategory && matchPrice;
    });
  }, [allProducts, selectedCategory, selectedPrice]);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center text-blue-800 mb-10">
        Sản Phẩm Cá Cảnh & Thủy Sinh
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar Filter */}
        <aside className="md:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
            <h3 className="text-xl font-semibold mb-4">Lọc sản phẩm</h3>

            {/* Filter loại */}
            <div className="mb-8">
              <h4 className="font-medium mb-3">Danh mục</h4>
              <label className="flex items-center mb-2 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value="all"
                  checked={selectedCategory === 'all'}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="mr-3"
                />
                <span>Tất cả sản phẩm</span>
              </label>
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center mb-2 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={cat.slug}
                    checked={selectedCategory === cat.slug}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="mr-3"
                  />
                  <span>{cat.name}</span>
                </label>
              ))}
            </div>

            {/* Filter giá */}
            <div>
              <h4 className="font-medium mb-3">Khoảng giá</h4>
              {priceRanges.map((range, idx) => (
                <label key={idx} className="flex items-center mb-2 cursor-pointer">
                  <input
                    type="radio"
                    name="price"
                    checked={selectedPrice.min === range.min && selectedPrice.max === range.max}
                    onChange={() => setSelectedPrice({ min: range.min, max: range.max })}
                    className="mr-3"
                  />
                  <span>{range.label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="md:col-span-3">
          {loading ? (
            <p className="text-center text-gray-500 py-12">Đang tải sản phẩm...</p>
          ) : (
            <>
              <p className="text-right text-gray-600 mb-6">
                Hiển thị {filteredProducts.length} sản phẩm
              </p>

              {filteredProducts.length === 0 ? (
                <p className="text-center text-gray-500 py-12">Không tìm thấy sản phẩm nào 😢</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}