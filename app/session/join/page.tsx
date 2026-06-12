'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function JoinSessionPage() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!code || code.length < 4) {
        setError('Please enter a valid session code');
        setLoading(false);
        return;
      }

      const res = await fetch(`/api/sessions/join?code=${code.toUpperCase()}`);
      if (!res.ok) {
        setError('Session not found or has ended');
        setLoading(false);
        return;
      }

      const session = await res.json();
      router.push(`/session/${session.id}/display?code=${code.toUpperCase()}`);
    } catch (err) {
      setError('Failed to join session');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Join EMDR Session</h1>
            <p className="text-slate-400">Enter the 6-character code from your therapist</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Session Code
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                maxLength={6}
                placeholder="ABC123"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white text-center text-2xl tracking-widest focus:border-cyan-500 focus:outline-none transition-colors placeholder-slate-600"
                disabled={loading}
              />
            </div>

            {error && (
              <div className="p-3 bg-red-900/20 border border-red-800 rounded-lg text-red-300 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 rounded-lg font-semibold text-white transition-colors"
            >
              {loading ? 'Joining...' : 'Join Session'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <p className="text-xs text-slate-400">
              💡 Your therapist will provide the session code when they start the session.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
