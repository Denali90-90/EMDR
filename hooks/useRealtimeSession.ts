import { useEffect, useRef, useCallback, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { BLSConfig } from '@/lib/types';

export interface RealtimeSessionState {
  status: 'pending' | 'active' | 'paused' | 'ended';
  config: BLSConfig;
  serverTime: number;
}

export function useRealtimeSession(sessionCode: string) {
  const [sessionState, setSessionState] = useState<RealtimeSessionState | null>(null);
  const [connected, setConnected] = useState(false);
  const channelRef = useRef<any>(null);

  useEffect(() => {
    if (!supabase || !sessionCode) return;

    const channel = supabase.channel(`session:${sessionCode}`);

    channel.on('broadcast', { event: 'bls_config' }, (payload) => {
      setSessionState(payload.payload);
    });

    channel.on('broadcast', { event: 'session_end' }, () => {
      setSessionState((prev) =>
        prev ? { ...prev, status: 'ended' } : null
      );
    });

    channel
      .subscribe((status) => {
        setConnected(status === 'SUBSCRIBED');
      });

    channelRef.current = channel;

    return () => {
      channel.unsubscribe();
    };
  }, [sessionCode]);

  const updateConfig = useCallback(
    (config: Partial<BLSConfig>) => {
      if (!channelRef.current) return;

      setSessionState((prev) =>
        prev
          ? {
              ...prev,
              config: { ...prev.config, ...config },
              serverTime: Date.now(),
            }
          : null
      );

      channelRef.current.send({
        type: 'broadcast',
        event: 'bls_config',
        payload: {
          status: sessionState?.status || 'active',
          config: { ...sessionState?.config, ...config },
          serverTime: Date.now(),
        },
      });
    },
    [sessionState]
  );

  const updateStatus = useCallback(
    (status: RealtimeSessionState['status']) => {
      if (!channelRef.current) return;

      setSessionState((prev) =>
        prev ? { ...prev, status, serverTime: Date.now() } : null
      );

      channelRef.current.send({
        type: 'broadcast',
        event: 'bls_config',
        payload: {
          status,
          config: sessionState?.config || {},
          serverTime: Date.now(),
        },
      });
    },
    [sessionState]
  );

  const endSession = useCallback(() => {
    if (!channelRef.current) return;

    channelRef.current.send({
      type: 'broadcast',
      event: 'session_end',
    });

    setSessionState((prev) =>
      prev ? { ...prev, status: 'ended' } : null
    );
  }, []);

  return {
    sessionState,
    connected,
    updateConfig,
    updateStatus,
    endSession,
  };
}
