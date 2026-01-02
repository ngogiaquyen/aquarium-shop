import { Truck, Gift, Shield, Phone } from 'lucide-react';

export default function PolicyHighlights() {
  return (
    <section className="bg-white py-8 border-y border-gray-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3">
              <Truck className="w-8 h-8 text-blue-600" />
            </div>
            <p className="font-semibold text-gray-900">Vận chuyển toàn quốc</p>
            <p className="text-sm text-gray-600">Vận chuyển nhanh chóng</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3">
              <Gift className="w-8 h-8 text-blue-600" />
            </div>
            <p className="font-semibold text-gray-900">Ưu đãi hấp dẫn</p>
            <p className="text-sm text-gray-600">Nhiều ưu đãi khuyến mãi hot</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <p className="font-semibold text-gray-900">Bảo đảm chất lượng</p>
            <p className="text-sm text-gray-600">Sản phẩm đã được kiểm định</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3">
              <Phone className="w-8 h-8 text-blue-600" />
            </div>
            <p className="font-semibold text-gray-900">Hotline: 0822221992</p>
            <p className="text-sm text-gray-600">Vui lòng gọi hotline để hỗ trợ</p>
          </div>
        </div>
      </div>
    </section>
  );
}