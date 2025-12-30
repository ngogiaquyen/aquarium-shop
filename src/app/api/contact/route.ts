import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { DbContactInfo } from '@/types/database';

export async function GET() {
  const rows = await query<DbContactInfo[]>('SELECT phone, hotline, email, address, hours FROM contact_info ORDER BY id LIMIT 1');
  const contact = rows[0] || null;
  return NextResponse.json(contact);
}


