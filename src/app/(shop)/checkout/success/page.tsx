'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Package, Home, FileText } from 'lucide-react';

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get('orderId');
  type OrderData = {
    orderId: string;
    customerInfo: {
      fullName: string;
      phone: string;
      address: string;
      ward?: string;
      district?: string;
      city?: string;
      paymentMethod: string;
    };
    items: Array<{
      id: string;
      name: string;
      price: number;
      quantity: number;
    }>;
    total: number;
  };
  const [orderData, setOrderData] = useState<OrderData | null>(null);

  useEffect(() => {
    if (orderId) {
      const savedOrder = localStorage.getItem('lastOrder');
      if (savedOrder) {
        setOrderData(JSON.parse(savedOrder));
      }
    } else {
      // Redirect to home if no orderId
      router.push('/');
    }
  }, [orderId, router]);

  if (!orderData) {
    return (
      <div className="container mx-auto px-4 content-max-width py-16 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Đang tải thông tin đơn hàng...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 content-max-width py-16">
      <div className="max-w-2xl mx-auto text-center">
        {/* Success Icon */}
        <div className="mb-8 flex justify-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
        </div>

        {/* Success Message */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Đặt hàng thành công!
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Cảm ơn bạn đã đặt hàng tại Aquarium Shop
        </p>

        {/* Order Info */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Package className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Thông tin đơn hàng</h2>
          </div>

          <div className="space-y-4 text-left">
            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">Mã đơn hàng:</span>
              <span className="font-bold text-lg text-blue-600">{orderData.orderId}</span>
            </div>

            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">Khách hàng:</span>
              <span className="font-semibold">{orderData.customerInfo.fullName}</span>
            </div>

            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">Số điện thoại:</span>
              <span className="font-semibold">{orderData.customerInfo.phone}</span>
            </div>

            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">Địa chỉ giao hàng:</span>
              <span className="font-semibold text-right max-w-xs">
                {orderData.customerInfo.address}, {orderData.customerInfo.ward}, {orderData.customerInfo.district}, {orderData.customerInfo.city}
              </span>
            </div>

            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">Phương thức thanh toán:</span>
              <span className="font-semibold">
                {orderData.customerInfo.paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng (COD)' : 'Chuyển khoản ngân hàng'}
              </span>
            </div>

            <div className="flex justify-between items-center py-3">
              <span className="text-gray-600">Tổng tiền:</span>
              <span className="font-bold text-2xl text-blue-700">
                {orderData.total.toLocaleString('vi-VN')} ₫
              </span>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h3 className="text-xl font-bold mb-4">Sản phẩm đã đặt:</h3>
          <div className="space-y-3">
            {orderData.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-600">Số lượng: {item.quantity}</p>
                </div>
                <p className="font-bold text-blue-700">
                  {(item.price * item.quantity).toLocaleString('vi-VN')} ₫
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Bước tiếp theo:</h3>
          <ul className="text-left space-y-2 text-gray-700">
            <li>• Chúng tôi sẽ liên hệ với bạn trong vòng 24 giờ để xác nhận đơn hàng</li>
            <li>• Đơn hàng sẽ được giao trong 2-5 ngày làm việc</li>
            <li>• Bạn sẽ nhận được thông báo qua SMS khi đơn hàng được giao</li>
            {orderData.customerInfo.paymentMethod === 'bank' && (
              <li>• Vui lòng chuyển khoản theo thông tin trong email xác nhận</li>
            )}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            <Home className="w-5 h-5" />
            Về trang chủ
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            <Package className="w-5 h-5" />
            Tiếp tục mua sắm
          </Link>
        </div>

        {/* Print Order */}
        <div className="mt-8">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
          >
            <FileText className="w-5 h-5" />
            In đơn hàng
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="container mx-auto px-4 content-max-width py-16 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Đang tải...</p>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}

