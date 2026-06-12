import { NextRequest, NextResponse } from 'next/server';
import { analyzeSessionWithAI } from '@/lib/ai-agents';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const analysis = await analyzeSessionWithAI(body);
    return NextResponse.json(analysis);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to analyze session' },
      { status: 500 }
    );
  }
}
