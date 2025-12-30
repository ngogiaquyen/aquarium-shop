import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  const rows = await query(
    'SELECT id, title, excerpt, content, tag, created_at FROM blog_posts ORDER BY created_at DESC'
  );
  return NextResponse.json(rows);
}


