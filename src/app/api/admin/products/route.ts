import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

export async function GET() {
  try {
    const rows = await query(
      'SELECT id, name, price, image, category, description, badge FROM products ORDER BY name ASC'
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching products:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Lỗi khi lấy danh sách sản phẩm', details: message },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await requireAuth(req);
    const body = await req.json();
    const { id, name, price, image, category, description, badge } = body;

    if (!name) {
      return NextResponse.json({ error: 'Thiếu name' }, { status: 400 });
    }

    if (id) {
      // Update existing product
      await query(
        `UPDATE products SET 
         name = ?, price = ?, image = ?, category = ?, description = ?, badge = ?
         WHERE id = ?`,
        [name, price ?? 0, image ?? '', category ?? '', description ?? '', badge ?? null, id]
      );
    } else {
      // Insert new product (id will be auto-generated)
      await query(
        `INSERT INTO products (name, price, image, category, description, badge)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [name, price ?? 0, image ?? '', category ?? '', description ?? '', badge ?? null]
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
    }
    console.error('Error saving product:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Lỗi khi lưu sản phẩm', details: message },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await requireAuth(req);
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Thiếu id' }, { status: 400 });
    }

    await query('DELETE FROM products WHERE id = ?', [id]);
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
    }
    console.error('Error deleting product:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Lỗi khi xóa sản phẩm', details: message },
      { status: 500 }
    );
  }
}


