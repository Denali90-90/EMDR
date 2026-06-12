'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function UploadPage() {
  const [dragActive, setDragActive] = useState(false);
  const [category, setCategory] = useState('neutral');

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link href="/dashboard/library" className="text-cyan-400 hover:text-cyan-300 text-sm mb-4 block">
        ← Back to Library
      </Link>

      <h1 className="text-3xl font-bold text-white mb-8">Upload Media</h1>

      <div className="space-y-6 bg-slate-900/50 border border-slate-800 p-8 rounded-lg">
        {/* Category Selection */}
        <div>
          <label className="block text-sm font-medium text-white mb-3">Category</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'happy_kids', label: '😊 Happy (Kids)' },
              { value: 'happy_adult', label: '🌟 Happy (Adult)' },
              { value: 'neutral', label: '⚪ Neutral' },
              { value: 'triggering_mild', label: '⚠️ Mild Trigger' },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setCategory(opt.value)}
                className={`p-3 rounded-lg border transition-colors text-left ${
                  category === opt.value
                    ? 'bg-cyan-600/20 border-cyan-600 text-cyan-400'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Drag & Drop Zone */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
            dragActive
              ? 'border-cyan-500 bg-cyan-900/10'
              : 'border-slate-700 bg-slate-900/30'
          }`}
        >
          <div className="text-4xl mb-3">📁</div>
          <p className="text-white font-semibold mb-1">Drag files here</p>
          <p className="text-slate-400 text-sm">or click to browse</p>
          <input
            type="file"
            multiple
            accept="image/*,audio/*"
            className="hidden"
          />
        </div>

        {/* Supported Formats */}
        <div className="text-sm text-slate-400">
          <p className="font-semibold text-white mb-2">Supported formats:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Images: JPG, PNG, WebP (max 10 MB)</li>
            <li>Audio: MP3, WAV (max 50 MB)</li>
          </ul>
        </div>

        {/* Submit Button */}
        <div className="flex gap-4 pt-4 border-t border-slate-700">
          <button className="flex-1 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-semibold text-white transition-colors disabled:opacity-50">
            Upload
          </button>
          <Link
            href="/dashboard/library"
            className="flex-1 px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg font-semibold text-white transition-colors text-center"
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}
