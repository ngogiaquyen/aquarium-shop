// lib/products.ts
export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  detailedDescription: string; // mô tả dài
  specs: { label: string; value: string }[]; // thông số
  images: string[]; // mảng ảnh cho gallery
  badge?: 'Hot' | 'New' | 'Sale';
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Cá Rồng Kim Long Quá Bối',
    price: 25000000,
    category: 'ca-rong',
    description: 'Dòng phong thủy cao cấp nhất, vảy sáng bóng',
    detailedDescription: `
      Cá Rồng Kim Long Quá Bối là biểu tượng của tài lộc và may mắn trong phong thủy.
      Cá có nguồn gốc từ Indonesia, size 25-30cm, khỏe mạnh, đã qua kiểm dịch.
      Đặc điểm: vảy xếp đều, ánh kim óng ánh, càng nuôi càng lên màu.
      Ý nghĩa phong thủy: Mang lại thịnh vượng, thăng tiến sự nghiệp cho gia chủ.
    `,
    specs: [
      { label: 'Kích thước', value: '25-30 cm' },
      { label: 'Nguồn gốc', value: 'Indonesia' },
      { label: 'Môi trường nuôi', value: 'Bể lớn ≥ 200cm, pH 6.5-7.5' },
      { label: 'Thức ăn', value: 'Tôm, cá nhỏ, thức ăn viên cao cấp' },
      { label: 'Tuổi thọ', value: '15-20 năm' },
    ],
    images: [
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&h=800&fit=crop&q=80',
    ],
    badge: 'Hot',
  },
  // Thêm các sản phẩm khác tương tự, mỗi cái có 3-5 ảnh + chi tiết
  // Ví dụ cá Dĩa, Koi, cây thủy sinh...
];