import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/schemas/contact.schema';
import { submitContactMessage, logActivity } from '@/lib/firebase/firestore';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Server-side Zod validation
    const validatedData = contactFormSchema.parse(body);

    // Save to Firestore
    const newMessage = await submitContactMessage({
      name: validatedData.name,
      company: validatedData.company || undefined,
      email: validatedData.email,
      phone: validatedData.phone || undefined,
      projectType: validatedData.projectType,
      estimatedBudget: validatedData.estimatedBudget || undefined,
      message: validatedData.message,
    });

    // Audit Log
    await logActivity(
      'MESSAGE_STATUS_CHANGED',
      'message',
      newMessage.id,
      `${validatedData.name} (${validatedData.projectType})`,
      `Received new contact message from ${validatedData.name} (${validatedData.email})`
    );

    return NextResponse.json({
      success: true,
      messageId: newMessage.id,
      status: 'NEW',
    });
  } catch (error: any) {
    console.error('Contact API submission error:', error);
    if (error.errors) {
      return NextResponse.json(
        { error: error.errors[0]?.message || 'Validation failed' },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
