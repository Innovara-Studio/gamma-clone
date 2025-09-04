'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Home() {
  const [title, setTitle] = useState('我的新簡報');
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function createDeck() {
    setBusy(true);
    const res = await fetch('/api/decks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    const data = await res.json();
    router.push(`/deck/${data.id}`);
  }

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="p-8 border rounded-lg shadow-sm space-y-4">
        <h1 className="text-2xl font-bold">Gamma Clone（MVP）</h1>
        <input
          className="border rounded px-3 py-2 w-80"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="輸入簡報標題"
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={createDeck}
          disabled={busy}
        >
          {busy ? '建立中…' : '建立新簡報'}
        </button>
      </div>
    </main>
  );
}
