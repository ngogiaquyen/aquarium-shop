import { NextResponse } from 'next/server';
import { ensureDb } from '@/lib/db';

export async function GET() {
  try {
    console.log('Initializing database...');
    await ensureDb();
    console.log('Database initialized successfully');
    return NextResponse.json({ 
      success: true, 
      message: 'Database initialized successfully. Tables should now be created.' 
    });
  } catch (error) {
    console.error('Database initialization error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to initialize database',
        details: message,
        stack: error instanceof Error ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}

