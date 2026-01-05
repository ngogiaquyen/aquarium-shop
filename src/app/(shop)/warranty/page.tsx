'use client';

import { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';

type PageSection = {
  id: string;
  title: string;
  body: string;
};

export default function WarrantyPage() {
  const [sections, setSections] = useState<PageSection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/admin/pages?type=warranty');
        if (!res.ok) throw new Error('Failed to load warranty');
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
          <Shield className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Chính sách bảo hành
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Nội dung được quản lý trong Admin và lưu trên database.
        </p>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 py-12">Đang tải nội dung...</p>
      ) : sections.length === 0 ? (
        <p className="text-center text-gray-500 py-12">Chưa có chính sách bảo hành.</p>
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
        <h2 className="text-3xl font-bold mb-4">Cần hỗ trợ bảo hành?</h2>
        <p className="text-xl mb-6 opacity-90">
          Liên hệ ngay với chúng tôi để được hỗ trợ nhanh chóng
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:0909123456"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Gọi ngay: 0909 123 456
          </a>
          <a
            href="/contact"
            className="inline-block bg-white/20 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/30 transition border-2 border-white"
          >
            Gửi yêu cầu bảo hành
          </a>
        </div>
      </div>
    </div>
  );
}

