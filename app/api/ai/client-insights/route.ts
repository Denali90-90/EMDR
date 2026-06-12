import { NextRequest, NextResponse } from 'next/server';
import { generateClientInsights } from '@/lib/ai-agents';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const insights = await generateClientInsights(body);
    return NextResponse.json(insights);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate insights' },
      { status: 500 }
    );
  }
}
