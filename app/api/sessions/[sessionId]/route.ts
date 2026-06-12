import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(
  request: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  if (!supabaseAdmin) {
    return NextResponse.json(
      { error: 'Supabase not configured' },
      { status: 500 }
    );
  }

  const { data, error } = await supabaseAdmin
    .from('sessions')
    .select(`
      *,
      client:clients(full_name, date_of_birth),
      protocol:protocols(name, config),
      events:session_events(*)
    `)
    .eq('id', params.sessionId)
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 404 }
    );
  }

  return NextResponse.json(data);
}

export async function PATCH(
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
    const { status, protocol_snapshot } = body;

    const updateData: any = {};
    if (status) updateData.status = status;
    if (protocol_snapshot) updateData.protocol_snapshot = protocol_snapshot;
    if (status === 'ended') updateData.ended_at = new Date().toISOString();

    const { data, error } = await supabaseAdmin
      .from('sessions')
      .update(updateData)
      .eq('id', params.sessionId)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}
