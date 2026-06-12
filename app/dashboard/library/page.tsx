'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface MediaAsset {
  id: string;
  asset_type: 'image' | 'audio';
  category: string;
  age_appropriate?: string;
  blob_url?: string;
}

export default function LibraryPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const res = await fetch('/api/media');
        const data = await res.json();
        setAssets(data || []);
      } catch (error) {
        console.error('Failed to fetch media:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAssets();
  }, []);

  if (loading) {
    return (
      <div className="p-8 max-w-7xl mx-auto">
        <div className="animate-pulse grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-32 bg-slate-900/50 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Media Library</h1>
          <p className="text-slate-400">Images and sounds for BLS sessions</p>
        </div>
        <Link
          href="/dashboard/library/upload"
          className="px-6 py-2 bg-amber-600 hover:bg-amber-500 rounded-lg font-semibold text-white transition-colors"
        >
          + Upload
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {assets.length > 0 ? (
          assets.map((asset) => (
            <div key={asset.id} className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-white">{asset.id}</h3>
                <span className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded">
                  {asset.asset_type}
                </span>
              </div>
              <div className="space-y-1 text-sm text-slate-400">
                <p>Category: <span className="text-slate-300">{asset.category}</span></p>
                <p>Age Group: <span className="text-slate-300">{asset.age_appropriate || 'All'}</span></p>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 bg-slate-900/30 rounded-lg border border-slate-800">
            <p className="text-slate-400 mb-4">No media assets yet. Supabase may not be configured.</p>
            <Link href="/dashboard/library/upload" className="text-cyan-400 hover:text-cyan-300">
              Upload your first asset →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
