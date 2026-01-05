'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

type Category = { 
  id: number; 
  name: string; 
  slug: string; 
  // Bạn có thể thêm image riêng nếu có, nếu không thì dùng hàm getCategoryImage cũ
};

interface CategoryCarouselProps {
  categories: Category[];
  loading: boolean;
}

const getCategoryImage = (slug: string) => {
  // Giữ nguyên hàm cũ của bạn để lấy ảnh dựa trên slug
  if (slug.includes('betta')) return "https://i.etsystatic.com/15686426/r/il/c6bfee/6029135054/il_570xN.6029135054_be3z.jpg";
  if (slug.includes('discus')) return "https://c8.alamy.com/comp/2M6T2BX/portrait-close-up-of-discus-fish-discus-in-aquarium-2M6T2BX.jpg";
  if (slug.includes('koi')) return "https://i.etsystatic.com/16077869/r/il/beee69/5193328526/il_fullxfull.5193328526_a76l.jpg";
  if (slug.includes('goldfish') || slug.includes('ca-vang')) return "https://media.istockphoto.com/id/1359964094/photo/beautiful-bright-small-goldfish-in-round-glass-aquarium-on-wooden-table-indoors.jpg?s=612x612&w=0&k=20&c=Qogb4rQ9z-zMNCkFj05iYAniZbGxKsNan2XhbIgTX4k=";
  // Placeholder chung nếu không khớp
  return "https://m.media-amazon.com/images/I/71OXOM8+1gL._AC_SL1500_.jpg";
};

export default function CategoryCarousel({ categories, loading }: CategoryCarouselProps) {
  if (loading) return null;

  return (
    <section className="py-16 bg-teal-500">
      <div className="container mx-auto px-4 content-max-width">
        {/* Tiêu đề */}
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          Shop by Categories
        </h2>

        {/* Carousel ngang */}
        <div className="relative">
          {/* Nút prev bên trái (giống ảnh có nút <) */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10">
            <div className="bg-white rounded-full p-2 shadow-lg">
              <ChevronLeft className="w-6 h-6 text-teal-600" />
            </div>
          </div>

          {/* Danh sách categories - scroll ngang trên mobile */}
          <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide snap-x snap-mandatory px-10">
            {categories.map((cat) => (
              <Link
                href={`/danh-muc/${cat.slug}`}
                key={cat.id}
                className="flex-shrink-0 w-64 snap-center"
              >
                <div className="bg-white rounded-3xl shadow-lg overflow-hidden transition hover:shadow-2xl hover:-translate-y-2">
                  {/* Ảnh sản phẩm trong vòng tròn */}
                  <div className="p-8">
                    <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden bg-gradient-to-br from-teal-50 to-cyan-50 shadow-inner">
                      <Image
                        src={getCategoryImage(cat.slug)}
                        alt={cat.name}
                        fill
                        className="object-contain drop-shadow-lg"
                      />
                    </div>
                  </div>

                  {/* Tên danh mục */}
                  <div className="pb-6 text-center">
                    <p className="text-lg font-semibold text-gray-800">
                      {cat.name}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Ẩn scrollbar (Tailwind không có sẵn, thêm CSS global nếu cần) */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}