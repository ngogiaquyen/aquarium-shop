// components/Footer.tsx
'use client';

import Link from 'next/link';
import { Facebook, Youtube, Phone, Mail, MapPin } from 'lucide-react';
import { useSiteConfig } from '@/app/store/siteConfigStore';

export default function Footer() {
  const { config } = useSiteConfig();

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-950 text-slate-100">
      <div className="container mx-auto px-4 content-max-width py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{config.brandName}</h3>
              <p className="mt-1 text-sm text-slate-400">{config.brandTagline}</p>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {config.footerAbout}
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold tracking-wide text-slate-400 uppercase mb-4">
              Danh mục
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products?category=ca-rong" className="text-slate-200 hover:text-white transition-colors">Cá Rồng</Link></li>
              <li><Link href="/products?category=ca-dia" className="text-slate-200 hover:text-white transition-colors">Cá Dĩa</Link></li>
              <li><Link href="/products?category=ca-koi" className="text-slate-200 hover:text-white transition-colors">Cá Koi</Link></li>
              <li><Link href="/products?category=cay-thuy-sinh" className="text-slate-200 hover:text-white transition-colors">Cây Thủy Sinh</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold tracking-wide text-slate-400 uppercase mb-4">
              Hỗ trợ
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/care-guide" className="text-slate-200 hover:text-white transition-colors">Hướng dẫn chăm sóc</Link></li>
              <li><Link href="/contact" className="text-slate-200 hover:text-white transition-colors">Liên hệ</Link></li>
              <li><Link href="/warranty" className="text-slate-200 hover:text-white transition-colors">Chính sách bảo hành</Link></li>
              <li><Link href="/shipping" className="text-slate-200 hover:text-white transition-colors">Vận chuyển toàn quốc</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-wide text-slate-400 uppercase">
              Liên hệ
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{config.headerHotline}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>{config.headerEmail}</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span>{config.footerAddress}</span>
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-3 pt-2">
              <a
                href={config.socialFacebook || '#'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900 hover:bg-slate-800 transition-colors"
              >
                <Facebook className="w-4 h-4 text-slate-100" />
              </a>
              <a
                href={config.socialYoutube || '#'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900 hover:bg-slate-800 transition-colors"
              >
                <Youtube className="w-4 h-4 text-slate-100" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500">
          <p>© 2025 {config.brandName}. All rights reserved.</p>
          <p>Thiết kế & phát triển bởi Quyến.</p>
        </div>
      </div>
    </footer>
  );
}
