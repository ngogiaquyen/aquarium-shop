// store/cartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'react-hot-toast';

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

type CartStore = {
  items: CartItem[];
  addItem: (product: { id: string; name: string; price: number; image: string }) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
};

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) =>
        set((state) => {
          const existingItem = state.items.find((item) => item.id === product.id);
          if (existingItem) {
            toast.success(`Đã tăng số lượng: ${product.name}`);
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          } else {
            toast.success(`Đã thêm vào giỏ: ${product.name}`);
            return {
              items: [...state.items, { ...product, quantity: 1 }],
            };
          }
        }),

      increaseQuantity: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        })),

      decreaseQuantity: (id) =>
        set((state) => {
          const item = state.items.find((i) => i.id === id);
          if (item && item.quantity === 1) {
            // Nếu giảm về 0 → hỏi xóa luôn?
            return { items: state.items.filter((i) => i.id !== id) };
          }
          return {
            items: state.items.map((item) =>
              item.id === id ? { ...item, quantity: item.quantity - 1 } : item
            ),
          };
        }),

      removeItem: (id) =>
        set((state) => {
          const item = state.items.find((i) => i.id === id);
          if (item) toast.error(`Đã xóa: ${item.name}`);
          return { items: state.items.filter((item) => item.id !== id) };
        }),

      clearCart: () => {
        toast.success('Đã làm trống giỏ hàng');
        set({ items: [] });
      },

      getTotalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),

      getTotalPrice: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    {
      name: 'aquarium-cart-storage', // key trong localStorage
    }
  )
);