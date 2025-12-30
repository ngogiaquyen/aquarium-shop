import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    cookieStore.delete('adminSession');

    return NextResponse.json({
      success: true,
      message: 'Đã đăng xuất thành công',
    });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { error: 'Lỗi khi đăng xuất' },
      { status: 500 }
    );
  }
}

