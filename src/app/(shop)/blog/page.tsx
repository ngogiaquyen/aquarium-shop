'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { NotebookPen } from 'lucide-react';

type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  tag?: string;
  created_at?: string;
};

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/blog');
        if (!res.ok) throw new Error('Failed to load blog');
        const data = await res.json();
        setPosts(
          data.map((row: { id: number; title: string; excerpt: string | null; content: string | null; tag: string | null; created_at: Date | string }) => ({
            id: String(row.id),
            title: row.title,
            excerpt: row.excerpt ?? '',
            content: row.content ?? '',
            tag: row.tag ?? '',
            created_at: row.created_at,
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
          <NotebookPen className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Blog thủy sinh & cá cảnh
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Kiến thức, kinh nghiệm và cảm hứng cho người chơi cá cảnh & thủy sinh.
        </p>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 py-12">Đang tải bài viết...</p>
      ) : posts.length === 0 ? (
        <p className="text-center text-gray-500 py-12">Chưa có bài viết nào.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between hover:shadow-lg transition"
            >
              <div>
                {post.tag && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3">
                    {post.tag}
                  </span>
                )}
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm line-clamp-4">{post.excerpt}</p>
              </div>
              {post.content && (
                <details className="mt-4 text-sm text-gray-700">
                  <summary className="cursor-pointer text-blue-600 hover:underline">
                    Xem chi tiết
                  </summary>
                  <div className="mt-2 whitespace-pre-line">{post.content}</div>
                </details>
              )}
            </article>
          ))}
        </div>
      )}

      <div className="mt-12 text-center text-sm text-gray-500">
        Nội dung blog được quản lý trong Admin và lưu trên database.
      </div>
    </div>
  );
}


