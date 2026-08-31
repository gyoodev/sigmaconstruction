import { NextRequest, NextResponse } from 'next/server';
import { seedFirestoreDatabase } from '@/lib/firebase/seed';

export async function GET(req: NextRequest) {
  try {
    const result = await seedFirestoreDatabase();
    return NextResponse.json(result, { status: result.success ? 200 : 207 });
  } catch (error: any) {
    console.error('Seed API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to seed Firestore',
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const result = await seedFirestoreDatabase({
      adminEmail: body.adminEmail,
      adminPassword: body.adminPassword,
    });
    return NextResponse.json(result, { status: result.success ? 200 : 207 });
  } catch (error: any) {
    console.error('Seed API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to seed Firestore',
      },
      { status: 500 }
    );
  }
}
