// app/cart/page.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useCart } from '@/app/store/cartStore';

export default function CartPage() {
  const { items, increaseQuantity, decreaseQuantity, removeItem, getTotalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 content-max-width py-16 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Giỏ hàng của bạn</h1>
        <p className="text-xl text-gray-600 mb-8">Hiện tại giỏ hàng trống 🛒</p>
        <Link
          href="/products"
          className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
        >
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 content-max-width py-12">
      <h1 className="text-4xl font-bold text-center text-blue-800 mb-10">Giỏ hàng của bạn</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Danh sách sản phẩm */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {items.map((item) => (
              <div key={item.id} className="flex items-center p-6 border-b last:border-0">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>

                <div className="flex-1 ml-6">
                  <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-blue-700 font-bold text-xl mt-1">
                    {(item.price * item.quantity).toLocaleString('vi-VN')} ₫
                  </p>
                  <p className="text-sm text-gray-500">Đơn giá: {item.price.toLocaleString('vi-VN')} ₫</p>
                </div>

                <div className="flex items-center gap-3 mr-6">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="w-10 h-10 rounded-full bg-blue-600 text-white hover:bg-blue-700 flex items-center justify-center transition"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={clearCart}
            className="mt-6 text-red-600 hover:text-red-800 font-medium"
          >
            Xóa toàn bộ giỏ hàng
          </button>
        </div>

        {/* Tổng tiền */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-8 sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Tóm tắt đơn hàng</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-lg">
                <span>Tạm tính ({items.length} sản phẩm):</span>
                <span className="font-bold">{getTotalPrice().toLocaleString('vi-VN')} ₫</span>
              </div>
              <div className="flex justify-between text-lg">
                <span>Phí vận chuyển:</span>
                <span className="text-green-600">Miễn phí</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-2xl font-bold text-blue-700">
                  <span>Tổng cộng:</span>
                  <span>{getTotalPrice().toLocaleString('vi-VN')} ₫</span>
                </div>
              </div>
            </div>

            <Link
              href="/checkout"
              className="block w-full mt-8 bg-blue-600 text-white py-4 rounded-lg text-xl font-bold hover:bg-blue-700 transition text-center"
            >
              Tiến hành thanh toán
            </Link>

            <Link
              href="/products"
              className="block text-center mt-4 text-blue-600 hover:underline"
            >
              ← Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}