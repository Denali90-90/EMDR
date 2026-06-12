import { NextRequest, NextResponse } from 'next/server';
import { analyzeSessionEvents } from '@/lib/session-replay';

export async function POST(request: NextRequest) {
  try {
    const { events } = await request.json();
    const analysis = await analyzeSessionEvents(events);
    return NextResponse.json(analysis);
  } catch (error) {
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}
