'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Step = 1 | 2 | 3 | 4;

const SYSTEM_PROTOCOLS = [
  {
    id: 'standard',
    name: 'Standard Adult',
    description: 'Default EMDR protocol — 1.5 Hz, moving dot',
    speed: 1.5,
    visual: 'moving_dot',
  },
  {
    id: 'pediatric',
    name: 'Pediatric Calm',
    description: 'Gentle protocol for children — 0.8 Hz, happy images',
    speed: 0.8,
    visual: 'image_sequence',
  },
  {
    id: 'intense',
    name: 'Intense Trauma Work',
    description: 'Faster BLS for acute trauma — 2.5 Hz, moving dot',
    speed: 2.5,
    visual: 'moving_dot',
  },
];

const MOCK_CLIENTS = [
  { id: '1', name: 'Jamie S. (8, Pediatric)', isPediatric: true },
  { id: '2', name: 'Alex T. (34, Adult)', isPediatric: false },
  { id: '3', name: 'Morgan R. (42, Adult)', isPediatric: false },
];

export default function NewSessionPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [sessionData, setSessionData] = useState({
    client: '',
    protocol: 'standard',
    mode: 'single' as 'single' | 'two_device',
  });

  const selectedClient = MOCK_CLIENTS.find((c) => c.id === sessionData.client);
  const selectedProtocol = SYSTEM_PROTOCOLS.find((p) => p.id === sessionData.protocol);

  const handleStart = async () => {
    if (!sessionData.client || !sessionData.protocol || !sessionData.mode) return;

    setLoading(true);
    try {
      const protocolMap: Record<string, any> = {
        standard: {
          visual_mode: 'moving_dot',
          speed_hz: 1.5,
          audio_enabled: true,
          audio_tone_hz_left: 440,
          audio_tone_hz_right: 440,
          audio_volume: 0.3,
          dot_color: '#06b6d4',
          dot_size: 'medium',
          flash_color: '#06b6d4',
          image_category: 'happy_kids',
          custom_image_ids: [],
        },
        pediatric: {
          visual_mode: 'image_sequence',
          speed_hz: 0.8,
          audio_enabled: false,
          audio_tone_hz_left: 440,
          audio_tone_hz_right: 440,
          audio_volume: 0.3,
          dot_color: '#06b6d4',
          dot_size: 'medium',
          flash_color: '#06b6d4',
          image_category: 'happy_kids',
          custom_image_ids: [],
        },
        intense: {
          visual_mode: 'moving_dot',
          speed_hz: 2.5,
          audio_enabled: true,
          audio_tone_hz_left: 440,
          audio_tone_hz_right: 440,
          audio_volume: 0.3,
          dot_color: '#06b6d4',
          dot_size: 'medium',
          flash_color: '#06b6d4',
          image_category: 'happy_kids',
          custom_image_ids: [],
        },
      };

      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: sessionData.client,
          protocol_id: selectedProtocol?.id,
          session_mode: sessionData.mode,
          protocol_snapshot: protocolMap[sessionData.protocol],
        }),
      });

      if (!res.ok) throw new Error('Failed to create session');

      const session = await res.json();

      if (sessionData.mode === 'two_device') {
        router.push(`/session/${session.id}/control?code=${session.session_code}`);
      } else {
        router.push(`/session/${session.id}/single`);
      }
    } catch (error) {
      console.error('Error creating session:', error);
      alert('Failed to create session. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => setStep((s) => Math.max(1, s - 1) as Step);
  const goNext = () => setStep((s) => Math.min(4, s + 1) as Step);

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link href="/dashboard/sessions" className="text-cyan-400 hover:text-cyan-300 text-sm mb-4 block">
        ← Back to Sessions
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">New Session</h1>
        <p className="text-slate-400">Step {step} of 4</p>
      </div>

      {/* Progress Bar */}
      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`flex-1 h-1 rounded-full transition-colors ${
              s <= step ? 'bg-cyan-600' : 'bg-slate-800'
            }`}
          />
        ))}
      </div>

      {/* Step 1: Client Selection */}
      {step === 1 && (
        <div className="space-y-6 bg-slate-900/50 border border-slate-800 p-8 rounded-lg">
          <h2 className="text-xl font-semibold text-white">Select a Client</h2>
          <div className="space-y-2">
            {MOCK_CLIENTS.map((client) => (
              <button
                key={client.id}
                onClick={() => setSessionData({ ...sessionData, client: client.id })}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  sessionData.client === client.id
                    ? 'bg-cyan-600/20 border-cyan-600 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                }`}
              >
                {client.name}
              </button>
            ))}
          </div>
          <div className="flex gap-4 pt-6 border-t border-slate-700">
            <button
              onClick={goNext}
              disabled={!sessionData.client}
              className="flex-1 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:opacity-50 rounded-lg font-semibold text-white transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Protocol Selection */}
      {step === 2 && (
        <div className="space-y-6 bg-slate-900/50 border border-slate-800 p-8 rounded-lg">
          <h2 className="text-xl font-semibold text-white">Select Protocol</h2>
          {selectedClient?.isPediatric && (
            <div className="p-3 bg-emerald-900/20 border border-emerald-700/30 rounded text-sm text-emerald-200">
              ✓ Pediatric client detected — "Pediatric Calm" recommended
            </div>
          )}
          <div className="space-y-2">
            {SYSTEM_PROTOCOLS.map((proto) => (
              <button
                key={proto.id}
                onClick={() => setSessionData({ ...sessionData, protocol: proto.id })}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  sessionData.protocol === proto.id
                    ? 'bg-cyan-600/20 border-cyan-600'
                    : 'bg-slate-800 border-slate-700 hover:border-slate-600'
                }`}
              >
                <h3 className="font-semibold text-white">{proto.name}</h3>
                <p className="text-sm text-slate-400 mt-1">{proto.description}</p>
              </button>
            ))}
          </div>
          <div className="flex gap-4 pt-6 border-t border-slate-700">
            <button
              onClick={goBack}
              className="flex-1 px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg font-semibold text-white transition-colors"
            >
              Back
            </button>
            <button
              onClick={goNext}
              className="flex-1 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-semibold text-white transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Mode Selection */}
      {step === 3 && (
        <div className="space-y-6 bg-slate-900/50 border border-slate-800 p-8 rounded-lg">
          <h2 className="text-xl font-semibold text-white">Choose Session Mode</h2>
          <div className="space-y-3">
            <button
              onClick={() => setSessionData({ ...sessionData, mode: 'single' })}
              className={`w-full text-left p-4 rounded-lg border transition-colors ${
                sessionData.mode === 'single'
                  ? 'bg-cyan-600/20 border-cyan-600'
                  : 'bg-slate-800 border-slate-700 hover:border-slate-600'
              }`}
            >
              <h3 className="font-semibold text-white">Single Device</h3>
              <p className="text-sm text-slate-400 mt-1">
                Split screen — BLS on top, your controls below. Run everything on one device.
              </p>
            </button>
            <button
              onClick={() => setSessionData({ ...sessionData, mode: 'two_device' })}
              className={`w-full text-left p-4 rounded-lg border transition-colors ${
                sessionData.mode === 'two_device'
                  ? 'bg-cyan-600/20 border-cyan-600'
                  : 'bg-slate-800 border-slate-700 hover:border-slate-600'
              }`}
            >
              <h3 className="font-semibold text-white">Two Devices</h3>
              <p className="text-sm text-slate-400 mt-1">
                Client gets a session code to join on their device. You control from yours.
              </p>
            </button>
          </div>
          <div className="flex gap-4 pt-6 border-t border-slate-700">
            <button
              onClick={goBack}
              className="flex-1 px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg font-semibold text-white transition-colors"
            >
              Back
            </button>
            <button
              onClick={goNext}
              className="flex-1 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-semibold text-white transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Review & Confirm */}
      {step === 4 && (
        <div className="space-y-6 bg-slate-900/50 border border-slate-800 p-8 rounded-lg">
          <h2 className="text-xl font-semibold text-white">Review Session</h2>
          <div className="space-y-4">
            <div className="p-4 bg-slate-800/50 rounded">
              <p className="text-sm text-slate-400">Client</p>
              <p className="text-lg font-semibold text-white">{selectedClient?.name}</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded">
              <p className="text-sm text-slate-400">Protocol</p>
              <p className="text-lg font-semibold text-white">{selectedProtocol?.name}</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded">
              <p className="text-sm text-slate-400">Mode</p>
              <p className="text-lg font-semibold text-white">
                {sessionData.mode === 'single' ? 'Single Device (Split Screen)' : 'Two Devices'}
              </p>
            </div>
          </div>
          <div className="flex gap-4 pt-6 border-t border-slate-700">
            <button
              onClick={goBack}
              className="flex-1 px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg font-semibold text-white transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleStart}
              disabled={loading}
              className="flex-1 px-6 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:opacity-50 rounded-lg font-semibold text-white transition-colors"
            >
              {loading ? 'Creating...' : 'Start Session'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
