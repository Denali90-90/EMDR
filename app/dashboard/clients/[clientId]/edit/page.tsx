'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function EditClientPage({ params }: { params: { clientId: string } }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    full_name: '',
    date_of_birth: '',
    general_notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const res = await fetch(`/api/clients/${params.clientId}`);
        const data = await res.json();
        setFormData({
          full_name: data.full_name,
          date_of_birth: data.date_of_birth,
          general_notes: data.general_notes,
        });
      } catch (err) {
        setError('Failed to load client');
      } finally {
        setLoading(false);
      }
    };

    fetchClient();
  }, [params.clientId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const res = await fetch(`/api/clients/${params.clientId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed to update client');

      router.push(`/dashboard/clients/${params.clientId}`);
    } catch (err) {
      setError('Failed to save changes. Please try again.');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link href={`/dashboard/clients/${params.clientId}`} className="text-cyan-400 hover:text-cyan-300 text-sm mb-4 block">
        ← Back to Client
      </Link>

      <h1 className="text-3xl font-bold text-white mb-8">Edit Client Profile</h1>

      {loading ? (
        <div className="animate-pulse space-y-4">
          <div className="h-12 bg-slate-900/50 rounded-lg"></div>
          <div className="h-12 bg-slate-900/50 rounded-lg"></div>
          <div className="h-32 bg-slate-900/50 rounded-lg"></div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 bg-slate-900/50 border border-slate-800 p-8 rounded-lg">
          {error && (
            <div className="p-3 bg-red-900/20 border border-red-800 rounded-lg text-red-300 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-white mb-2">Client Name</label>
            <input
              type="text"
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:outline-none transition-colors disabled:opacity-50"
              disabled={saving}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">Date of Birth</label>
            <input
              type="date"
              value={formData.date_of_birth}
              onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:outline-none transition-colors disabled:opacity-50"
              disabled={saving}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">Clinical Notes</label>
            <textarea
              value={formData.general_notes}
              onChange={(e) => setFormData({ ...formData, general_notes: e.target.value })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:outline-none transition-colors h-32 resize-none disabled:opacity-50"
              disabled={saving}
            />
          </div>

          <div className="flex gap-4 pt-4 border-t border-slate-700">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:opacity-50 rounded-lg font-semibold text-white transition-colors"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <Link
              href={`/dashboard/clients/${params.clientId}`}
              className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg font-semibold text-white transition-colors"
            >
              Cancel
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
