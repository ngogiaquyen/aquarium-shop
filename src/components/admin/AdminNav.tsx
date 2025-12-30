'use client';

import { LayoutDashboard } from 'lucide-react';

type TabKey =
  | 'brand'
  | 'products'
  | 'blogs'
  | 'categories'
  | 'care'
  | 'contact'
  | 'warranty'
  | 'shipping'
  | 'orders';

type AdminNavProps = {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
};

export default function AdminNav({ activeTab, onTabChange }: AdminNavProps) {
  const tabs = [
    { key: 'brand' as TabKey, label: 'Thương hiệu & màu sắc' },
    { key: 'products' as TabKey, label: 'Sản phẩm' },
    { key: 'categories' as TabKey, label: 'Danh mục sản phẩm' },
    { key: 'orders' as TabKey, label: 'Đơn hàng' },
    { key: 'blogs' as TabKey, label: 'Blog' },
    { key: 'care' as TabKey, label: 'Hướng dẫn chăm sóc' },
    { key: 'contact' as TabKey, label: 'Liên hệ' },
    { key: 'warranty' as TabKey, label: 'Chính sách bảo hành' },
    { key: 'shipping' as TabKey, label: 'Vận chuyển toàn quốc' },
  ];

  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            <LayoutDashboard className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Trang Admin</p>
            <p className="text-xs text-slate-500">Quản lý nội dung động</p>
          </div>
        </div>
        <nav className="flex flex-col p-2">
          {tabs.map((item) => (
            <button
              key={item.key}
              onClick={() => onTabChange(item.key)}
              className={`text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                activeTab === item.key
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}

