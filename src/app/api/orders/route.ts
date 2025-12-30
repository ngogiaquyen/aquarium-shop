import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { QueryResult, DbOrder, DbOrderItem } from '@/types/database';

type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

type CustomerInfo = {
  fullName: string;
  phone: string;
  email?: string;
  address: string;
  city?: string;
  district?: string;
  ward?: string;
  paymentMethod: string;
  note?: string;
};

export async function GET(req: NextRequest) {
  try {
    const orders = await query<DbOrder[]>(
      `SELECT * FROM orders ORDER BY created_at DESC`
    );

    // Get order items for each order
    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const items = await query<DbOrderItem[]>(
          `SELECT * FROM order_items WHERE order_id = ?`,
          [order.id]
        );
        return {
          ...order,
          items,
        };
      })
    );

    return NextResponse.json(ordersWithItems);
  } catch (error) {
    console.error('Get orders error', error);
    return NextResponse.json({ error: 'Lỗi server khi lấy đơn hàng' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const items: OrderItem[] = body.items || [];
    const total: number = body.total || 0;
    const customerInfo: CustomerInfo = body.customerInfo;

    if (!items.length || !customerInfo?.fullName || !customerInfo?.phone || !customerInfo?.address) {
      return NextResponse.json({ error: 'Thiếu thông tin đơn hàng' }, { status: 400 });
    }

    // Tạo đơn hàng
    const result = await query<QueryResult>(
      `INSERT INTO orders 
        (order_code, full_name, phone, email, address, city, district, ward, payment_method, note, total, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        null, // tạm thời, sẽ cập nhật sau bằng id
        customerInfo.fullName,
        customerInfo.phone,
        customerInfo.email ?? '',
        customerInfo.address,
        customerInfo.city ?? '',
        customerInfo.district ?? '',
        customerInfo.ward ?? '',
        customerInfo.paymentMethod,
        customerInfo.note ?? '',
        total,
      ]
    );

    const orderId = result.insertId as number;
    const orderCode = `ORD-${orderId}`;

    // Cập nhật mã đơn
    await query('UPDATE orders SET order_code = ? WHERE id = ?', [orderCode, orderId]);

    // Lưu chi tiết sản phẩm
    for (const item of items) {
      // Convert product_id to number if it's a string
      const productId = typeof item.id === 'string' ? parseInt(item.id, 10) : item.id;
      await query(
        `INSERT INTO order_items 
          (order_id, product_id, product_name, price, quantity, image)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [orderId, productId || null, item.name, item.price, item.quantity, item.image]
      );
    }

    return NextResponse.json({ success: true, orderId, orderCode });
  } catch (error) {
    console.error('Create order error', error);
    return NextResponse.json({ error: 'Lỗi server khi tạo đơn hàng' }, { status: 500 });
  }
}


