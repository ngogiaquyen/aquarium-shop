'use client';

import { useEffect, useState } from 'react';
import { Truck } from 'lucide-react';

type PageSection = {
  id: string;
  title: string;
  body: string;
};

export default function ShippingPage() {
  const [sections, setSections] = useState<PageSection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/admin/pages?type=shipping');
        if (!res.ok) throw new Error('Failed to load shipping');
        const data = await res.json();
        setSections(
          data.map((row: { id: number; title: string; body: string | null }) => ({
            id: String(row.id),
            title: row.title,
            body: row.body ?? '',
          }))
        );
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="container mx-auto px-4 content-max-width py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
          <Truck className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Vận chuyển toàn quốc
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Nội dung chính sách vận chuyển được quản lý trong Admin và lưu trên database.
        </p>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 py-12">Đang tải nội dung...</p>
      ) : sections.length === 0 ? (
        <p className="text-center text-gray-500 py-12">Chưa có nội dung vận chuyển.</p>
      ) : (
        <div className="space-y-8 mb-16">
          {sections.map((section) => (
            <article key={section.id} className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {section.body}
              </p>
            </article>
          ))}
        </div>
      )}

      <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Cần tư vấn về vận chuyển?</h2>
        <p className="text-xl mb-6 opacity-90">
          Liên hệ với chúng tôi để được hỗ trợ tốt nhất
        </p>
        <a
          href="/contact"
          className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Liên hệ ngay
        </a>
      </div>
    </div>
  );
}

