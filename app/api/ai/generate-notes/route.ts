import { NextRequest, NextResponse } from 'next/server';
import { generateSessionNotes } from '@/lib/ai-notes';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const notes = await generateSessionNotes(body);
    return NextResponse.json({ notes });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate notes' },
      { status: 500 }
    );
  }
}
