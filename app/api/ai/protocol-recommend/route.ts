import { NextRequest, NextResponse } from 'next/server';
import { recommendProtocolForClient } from '@/lib/ai-agents';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const recommendation = await recommendProtocolForClient(body);
    return NextResponse.json(recommendation);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to recommend protocol' },
      { status: 500 }
    );
  }
}
