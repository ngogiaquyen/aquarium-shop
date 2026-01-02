'use client';

import Image from 'next/image';
import { Fish } from 'lucide-react';

type Category = { id: number; name: string; slug: string };

interface CategoryGridProps {
  categories: Category[];
  loading: boolean;
}

const getCategoryImage = (slug: string) => {
  if (slug.includes('betta')) return "https://i.etsystatic.com/15686426/r/il/c6bfee/6029135054/il_570xN.6029135054_be3z.jpg";
  if (slug.includes('discus')) return "https://c8.alamy.com/comp/2M6T2BX/portrait-close-up-of-discus-fish-discus-in-aquarium-2M6T2BX.jpg";
  if (slug.includes('koi')) return "https://i.etsystatic.com/16077869/r/il/beee69/5193328526/il_fullxfull.5193328526_a76l.jpg";
  if (slug.includes('goldfish') || slug.includes('ca-vang')) return "https://media.istockphoto.com/id/1359964094/photo/beautiful-bright-small-goldfish-in-round-glass-aquarium-on-wooden-table-indoors.jpg?s=612x612&w=0&k=20&c=Qogb4rQ9z-zMNCkFj05iYAniZbGxKsNan2XhbIgTX4k=";
  return "https://www.color-meanings.com/wp-content/uploads/Discus.jpeg";
};

export default function CategoryGrid({ categories, loading }: CategoryGridProps) {
  if (loading) return null;

  const placeholderCount = Math.max(0, 5 - categories.length);

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">Danh Mục Sản Phẩm</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 lg:gap-8">
          {/* Tất cả sản phẩm */}
          <div className="group cursor-pointer transition transform hover:scale-105">
            <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-full shadow-lg">
              <Image
                src="https://cdn.shopify.com/s/files/1/0311/3149/files/discus.jpg?v=1682104559"
                alt="Tất cả sản phẩm"
                fill
                className="object-cover group-hover:scale-110 transition duration-300"
              />
            </div>
            <p className="text-center font-semibold text-gray-800">Tất cả sản phẩm</p>
          </div>

          {/* Danh mục từ DB */}
          {categories.map((cat) => (
            <div key={cat.id} className="group cursor-pointer transition transform hover:scale-105">
              <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-full shadow-lg">
                <Image
                  src={getCategoryImage(cat.slug)}
                  alt={cat.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
              <p className="text-center font-semibold text-gray-800">{cat.name}</p>
            </div>
          ))}

          {/* Placeholder */}
          {Array.from({ length: placeholderCount }).map((_, i) => (
            <div key={`placeholder-${i}`} className="group cursor-pointer transition transform hover:scale-105">
              <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-full shadow-lg bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center">
                <Fish className="w-16 h-16 text-teal-600" />
              </div>
              <p className="text-center font-semibold text-gray-800">Sắp có</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}