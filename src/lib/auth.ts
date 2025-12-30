import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { query } from './db';

export async function getAuthUser(req?: NextRequest) {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('adminSession')?.value;

    if (!sessionToken) {
      return null;
    }

    // Decode session token
    const decoded = Buffer.from(sessionToken, 'base64').toString('utf-8');
    const [userId] = decoded.split(':');
    
    // Lấy thông tin user từ database
    const users = await query<Array<{ id: number; username: string; role: string }>>(
      'SELECT id, username, role FROM users WHERE id = ?',
      [parseInt(userId, 10)]
    );

    if (users.length === 0) {
      return null;
    }

    return {
      id: users[0].id,
      username: users[0].username,
      role: users[0].role,
    };
  } catch (error) {
    console.error('Auth check error:', error);
    return null;
  }
}

export async function requireAuth(req?: NextRequest) {
  const user = await getAuthUser(req);
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}

