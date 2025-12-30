import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

export async function GET() {
  try {
    const rows = await query(
      'SELECT id, name, slug FROM categories ORDER BY name ASC'
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching categories:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Lỗi khi lấy danh sách danh mục', details: message },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await requireAuth(req);
    const body = await req.json();
    const { id, name, slug } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: 'Thiếu name hoặc slug' }, { status: 400 });
    }

    if (id) {
      // Update existing category
      await query(
        `UPDATE categories SET name = ?, slug = ? WHERE id = ?`,
        [name, slug, id]
      );
    } else {
      // Insert new category (id will be auto-generated)
      await query(
        `INSERT INTO categories (name, slug) VALUES (?, ?)`,
        [name, slug]
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
    }
    console.error('Error saving category:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Lỗi khi lưu danh mục', details: message },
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

    await query('DELETE FROM categories WHERE id = ?', [id]);
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
    }
    console.error('Error deleting category:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Lỗi khi xóa danh mục', details: message },
      { status: 500 }
    );
  }
}

