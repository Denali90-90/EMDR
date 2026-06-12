import { NextRequest, NextResponse } from 'next/server';
import { generateTherapistGuidance } from '@/lib/ai-agents';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const guidance = await generateTherapistGuidance(body);
    return NextResponse.json({ guidance });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate guidance' },
      { status: 500 }
    );
  }
}
