import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(
  request: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  if (!supabaseAdmin) {
    return NextResponse.json(
      { error: 'Supabase not configured' },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { event_type, payload, offset_seconds } = body;

    if (!event_type) {
      return NextResponse.json(
        { error: 'Missing event_type' },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('session_events')
      .insert([
        {
          session_id: params.sessionId,
          event_type,
          payload: payload || {},
          offset_seconds: offset_seconds || 0,
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}
