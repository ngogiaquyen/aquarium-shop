'use client';

import { useEffect, useState } from 'react';
import HeroBanner from '@/components/home/HeroBanner';
import PolicyHighlights from '@/components/home/PolicyHighlights';
import CategoryGrid from '@/components/home/CategoryGrid';
import HotProductsSection from '@/components/home/HotProductsSection';
import DealOfTheDaySection from '@/components/home/DealOfTheDaySection';
import AllProductsSection from '@/components/home/AllProductsSection';
import { Product } from '@/data/products/products';
import { DbCategory } from '@/types/database';
import { useSiteConfig } from '@/app/store/siteConfigStore';
import PromotionBanners from '@/components/home/PromotionBanners';
import SpecialHotDealSection from '@/components/home/SpecialHotDealSection';

type Category = { id: number; name: string; slug: string };

export default function HomePage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const { config } = useSiteConfig();

  useEffect(() => {
    const loadData = async () => {
      try {
        const productsRes = await fetch('/api/admin/products');
        if (productsRes.ok) {
          const data = await productsRes.json();
          const mapped: Product[] = data.map((row: any) => ({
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <HeroBanner brandName={config.brandName} brandTagline={config.brandTagline} />
      <PolicyHighlights />
      <HotProductsSection products={allProducts} />
      <CategoryGrid categories={categories} loading={loading} />
      {/* <SpecialCollection /> */}
      <DealOfTheDaySection  products={allProducts} />
      <SpecialHotDealSection specialProducts={allProducts.slice(0, 3)} hotDealProducts={allProducts.slice(0, 7)} />
      <PromotionBanners />
      <AllProductsSection products={allProducts} categories={categories} loading={loading} />
    </div>
  );
}