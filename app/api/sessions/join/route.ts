import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase not configured' },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.json(
      { error: 'Missing session code' },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from('sessions')
    .select('id, status')
    .eq('session_code', code.toUpperCase())
    .in('status', ['pending', 'active', 'paused'])
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: 'Session not found or has ended' },
      { status: 404 }
    );
  }

  return NextResponse.json(data);
}
