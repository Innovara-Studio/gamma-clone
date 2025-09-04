'use client';

import { useEffect, useState } from 'react';
import SlideEditor from '@/components/editor/SlideEditor';
import Toolbar from '@/components/editor/Toolbar';
import SlideList from '@/components/editor/SlideList';
import { useEditorStore } from '@/store/useEditorStore';

async function fetchDeck(id: string) {
  const res = await fetch(`/api/decks/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Fetch deck failed');
  return res.json();
}

export default function DeckEditorPage({ params }: { params: { id: string } }) {
  const { deck, setDeck, index, setIndex, updateCurrentSlide, addSlide, deleteSlide } = useEditorStore();
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchDeck(params.id).then(setDeck);
  }, [params.id, setDeck]);

  if (!deck) return <div className="p-6">載入中…</div>;
  const current = deck.slides[index];

  async function saveAll() {
    setSaving(true);
    const res = await fetch(`/api/decks/${deck.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: deck.title, theme: deck.theme, settings: deck.settings, slides: deck.slides }),
    });
    const data = await res.json();
    setDeck(data);
    setSaving(false);
  }

  async function publish() {
    const res = await fetch(`/api/decks/${deck.id}/publish`, { method: 'POST' });
    const data = await res.json();
    alert(`公開連結：${location.origin}/view/${data.token}`);
  }

  async function addImage(file: File) {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    const { url } = await res.json();

    const c = structuredClone(current.content);
    c.content = c.content || [];
    c.content.push({ type: 'paragraph', content: [{ type: 'text', text: '' }] });
    c.content.push({ type: 'image', attrs: { src: url, alt: file.name } });
    updateCurrentSlide(c);
  }

  return (
    <div className="flex h-screen">
      <SlideList slides={deck.slides} currentIndex={index} onPick={setIndex} />
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between p-3 border-b">
          <input
            className="text-xl font-semibold outline-none"
            value={deck.title}
            onChange={(e) => setDeck({ ...deck, title: e.target.value })}
          />
          <div className="flex gap-2">
            <a
              className="px-3 py-1 rounded bg-slate-100"
              href={`/api/export/pdf/${deck.id}`}
              target="_blank"
            >
              匯出 PDF
            </a>
            <button className="px-3 py-1 rounded bg-blue-600 text-white" onClick={saveAll}>
              {saving ? '儲存中…' : '儲存'}
            </button>
            <button className="px-3 py-1 rounded bg-emerald-600 text-white" onClick={publish}>
              發佈公開
            </button>
          </div>
        </div>
        <Toolbar onAddImage={addImage} onAddSlide={addSlide} onDeleteSlide={deleteSlide} />
        <div className="p-4 overflow-auto">
          <SlideEditor content={current.content} onUpdate={updateCurrentSlide} />
        </div>
      </div>
    </div>
  );
}
