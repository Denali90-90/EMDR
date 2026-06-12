import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { generateSessionCode } from '@/lib/session-code';

export async function GET() {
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
      protocol:protocols(name, config)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  if (!supabaseAdmin) {
    return NextResponse.json(
      { error: 'Supabase not configured' },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { client_id, protocol_id, session_mode, protocol_snapshot } = body;

    if (!protocol_id || !session_mode) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const session_code = generateSessionCode();

    const { data, error } = await supabaseAdmin
      .from('sessions')
      .insert([
        {
          client_id: client_id || null,
          protocol_id,
          session_code,
          mode: session_mode,
          status: 'pending',
          protocol_snapshot: protocol_snapshot || {},
          therapist_id: 'demo-therapist', // TODO: replace with authenticated user ID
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
