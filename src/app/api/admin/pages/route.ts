import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

// type: 'blog' | 'care' | 'contact' | 'warranty' | 'shipping'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');

  if (!type) {
    return NextResponse.json({ error: 'Thiếu type' }, { status: 400 });
  }

  const rows = await query(
    'SELECT id, type, title, body, sort_order FROM pages WHERE type = ? ORDER BY sort_order ASC, id ASC',
    [type]
  );

  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  try {
    await requireAuth(req);
    const body = await req.json();
  const { id, type, title, body: content, sort_order } = body;

  if (!type || !title) {
    return NextResponse.json({ error: 'Thiếu type hoặc title' }, { status: 400 });
  }

  if (id) {
    // update
    await query(
      'UPDATE pages SET title = ?, body = ?, sort_order = ? WHERE id = ? AND type = ?',
      [title, content ?? '', sort_order ?? 0, id, type]
    );
  } else {
    // insert
    await query(
      'INSERT INTO pages (type, title, body, sort_order) VALUES (?, ?, ?, ?)',
      [type, title, content ?? '', sort_order ?? 0]
    );
  }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
    }
    throw error;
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

    await query('DELETE FROM pages WHERE id = ?', [id]);
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
    }
    throw error;
  }
}


