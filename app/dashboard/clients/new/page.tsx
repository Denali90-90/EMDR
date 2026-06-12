'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewClientPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    full_name: '',
    date_of_birth: '',
    general_notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!formData.full_name || !formData.date_of_birth) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }

      const res = await fetch('/api/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed to create client');

      router.push('/dashboard/clients');
    } catch (err) {
      setError('Failed to create client. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <Link href="/dashboard/clients" className="text-cyan-400 hover:text-cyan-300 text-sm mb-4 block">
          ← Back to Clients
        </Link>
        <h1 className="text-3xl font-bold text-white mb-2">Add New Client</h1>
        <p className="text-slate-400">Create a new client profile</p>
      </div>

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
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none transition-colors disabled:opacity-50"
            placeholder="Enter client's name"
            disabled={loading}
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
            disabled={loading}
          />
          <p className="text-xs text-slate-500 mt-1">Used to determine if pediatric protocols apply</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">Clinical Notes</label>
          <textarea
            value={formData.general_notes}
            onChange={(e) => setFormData({ ...formData, general_notes: e.target.value })}
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none transition-colors h-32 resize-none disabled:opacity-50"
            placeholder="General notes about this client..."
            disabled={loading}
          />
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:opacity-50 rounded-lg font-semibold text-white transition-colors"
          >
            {loading ? 'Saving...' : 'Save Client'}
          </button>
          <Link
            href="/dashboard/clients"
            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg font-semibold text-white transition-colors"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
