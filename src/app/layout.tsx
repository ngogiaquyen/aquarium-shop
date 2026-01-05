import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Toaster } from 'react-hot-toast'; // Thêm dòng này
import { Baloo_2 } from 'next/font/google';

const baloo2 = Baloo_2({
  subsets: ['latin', 'vietnamese'], // Thêm vietnamese để hỗ trợ tiếng Việt tốt hơn
  weight: ['400', '500', '600', '700', '800'], // Chọn các weight bạn cần
  variable: '--font-baloo2', // Để dùng với CSS variables (tùy chọn)
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={baloo2.className}>
      <body className="bg-gray-50 min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#333',
              color: '#fff',
              fontSize: '16px',
            },
            success: {
              icon: '🐟',
            },
          }}
        />
      </body>
    </html>
  );
}