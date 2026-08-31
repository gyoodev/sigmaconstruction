import { NextResponse } from 'next/server';
import { seedFirestoreDatabase } from '@/lib/firebase/seed';

export async function GET() {
  try {
    const result = await seedFirestoreDatabase();
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Unknown error occurred while seeding Firestore database',
      },
      { status: 500 }
    );
  }
}

export async function POST() {
  try {
    const result = await seedFirestoreDatabase();
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Unknown error occurred while seeding Firestore database',
      },
      { status: 500 }
    );
  }
}
