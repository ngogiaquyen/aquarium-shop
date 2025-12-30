import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CmsProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  badge?: 'Hot' | 'New' | 'Sale';
};

export type CmsBlog = {
  id: string;
  title: string;
  excerpt: string;
  tag?: string;
};

export type CmsCategory = {
  id: string;
  name: string;
  slug: string;
};

export type CmsSection = {
  id: string;
  title: string;
  body: string;
};

export type CmsContact = {
  phone: string;
  hotline: string;
  email: string;
  address: string;
  hours: string;
};

export type CmsState = {
  products: CmsProduct[];
  blogs: CmsBlog[];
  categories: CmsCategory[];
  careGuides: CmsSection[];
  contact: CmsContact;
  warranty: CmsSection[];
  shipping: CmsSection[];
  setProducts: (items: CmsProduct[]) => void;
  upsertProduct: (item: CmsProduct) => void;
  deleteProduct: (id: string) => void;
  setBlogs: (items: CmsBlog[]) => void;
  upsertBlog: (item: CmsBlog) => void;
  deleteBlog: (id: string) => void;
  setCategories: (items: CmsCategory[]) => void;
  upsertCategory: (item: CmsCategory) => void;
  deleteCategory: (id: string) => void;
  setCareGuides: (items: CmsSection[]) => void;
  setContact: (info: CmsContact) => void;
  setWarranty: (items: CmsSection[]) => void;
  setShipping: (items: CmsSection[]) => void;
};

const defaultState: Omit<
  CmsState,
  | 'setProducts'
  | 'upsertProduct'
  | 'deleteProduct'
  | 'setBlogs'
  | 'upsertBlog'
  | 'deleteBlog'
  | 'setCategories'
  | 'upsertCategory'
  | 'deleteCategory'
  | 'setCareGuides'
  | 'setContact'
  | 'setWarranty'
  | 'setShipping'
> = {
  products: [
    {
      id: 'p-1',
      name: 'Cá Rồng Kim Long',
      price: 25000000,
      image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600&h=600&fit=crop&q=80',
      category: 'ca-rong',
      description: 'Phong thủy cao cấp, vảy ánh kim.',
      badge: 'Hot',
    },
  ],
  blogs: [
    {
      id: 'b-1',
      title: 'Cách setup bể thủy sinh tối giản',
      excerpt: 'Hướng dẫn từng bước để có bể xanh, sạch, đẹp.',
      tag: 'Care',
    },
  ],
  categories: [
    { id: 'c-1', name: 'Cá Rồng', slug: 'ca-rong' },
    { id: 'c-2', name: 'Cá Dĩa', slug: 'ca-dia' },
    { id: 'c-3', name: 'Cá Koi', slug: 'ca-koi' },
    { id: 'c-4', name: 'Cây Thủy Sinh', slug: 'cay-thuy-sinh' },
  ],
  careGuides: [
    { id: 'cg-1', title: 'Chăm sóc cá Rồng', body: 'Bể ≥ 200cm, pH 6.5-7.5, nhiệt 26-30°C, lọc mạnh.' },
    { id: 'cg-2', title: 'Chăm sóc cá Dĩa', body: 'Bể 100cm, pH 6.0-7.0, nhiệt 28-30°C, thay nước đều.' },
  ],
  contact: {
    phone: '0909 123 456',
    hotline: '1900 1234',
    email: 'aquariumshop@gmail.com',
    address: '123 Đường ABC, Quận 1, TP.HCM',
    hours: 'Thứ 2 - Chủ nhật: 8:00 - 20:00',
  },
  warranty: [
    { id: 'w-1', title: 'Bảo hành cá cảnh', body: '7 ngày đối với cá chết do vận chuyển, cung cấp video trong 24h.' },
    { id: 'w-2', title: 'Bảo hành thiết bị', body: '12 tháng cho thiết bị điện, đổi mới hoặc sửa chữa tùy tình trạng.' },
  ],
  shipping: [
    { id: 's-1', title: 'Vận chuyển toàn quốc', body: 'Miễn phí đơn từ 500.000đ, giao 2-5 ngày.' },
    { id: 's-2', title: 'Đóng gói an toàn', body: 'Túi oxy, hộp cách nhiệt, tem “Hàng sống” chống sốc.' },
  ],
};

export const useCmsStore = create<CmsState>()(
  persist(
    (set) => ({
      ...defaultState,
      setProducts: (items) => set({ products: items }),
      upsertProduct: (item) =>
        set((state) => {
          const exists = state.products.find((p) => p.id === item.id);
          if (exists) {
            return {
              products: state.products.map((p) => (p.id === item.id ? item : p)),
            };
          }
          return { products: [...state.products, item] };
        }),
      deleteProduct: (id) =>
        set((state) => ({ products: state.products.filter((p) => p.id !== id) })),
      setBlogs: (items) => set({ blogs: items }),
      upsertBlog: (item) =>
        set((state) => {
          const exists = state.blogs.find((b) => b.id === item.id);
          if (exists) {
            return { blogs: state.blogs.map((b) => (b.id === item.id ? item : b)) };
          }
          return { blogs: [...state.blogs, item] };
        }),
      deleteBlog: (id) =>
        set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) })),
      setCategories: (items) => set({ categories: items }),
      upsertCategory: (item) =>
        set((state) => {
          const exists = state.categories.find((c) => c.id === item.id);
          if (exists) {
            return { categories: state.categories.map((c) => (c.id === item.id ? item : c)) };
          }
          return { categories: [...state.categories, item] };
        }),
      deleteCategory: (id) =>
        set((state) => ({ categories: state.categories.filter((c) => c.id !== id) })),
      setCareGuides: (items) => set({ careGuides: items }),
      setContact: (info) => set({ contact: info }),
      setWarranty: (items) => set({ warranty: items }),
      setShipping: (items) => set({ shipping: items }),
    }),
    { name: 'aquarium-cms-store' }
  )
);


