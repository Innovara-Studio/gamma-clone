'use client';

import { create } from 'zustand';

interface EditorState {
  deck: any | null;
  index: number;
  setDeck: (d: any) => void;
  setIndex: (i: number) => void;
  updateCurrentSlide: (content: any) => void;
  addSlide: () => void;
  deleteSlide: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  deck: null,
  index: 0,
  setDeck: (d) => set({ deck: d, index: 0 }),
  setIndex: (i) => set({ index: i }),
  updateCurrentSlide: (content) => {
    const { deck, index } = get();
    if (!deck) return;
    const slides = [...deck.slides];
    slides[index] = { ...slides[index], content };
    set({ deck: { ...deck, slides } });
  },
  addSlide: () => {
    const { deck } = get();
    if (!deck) return;
    const slides = [...deck.slides];
    slides.push({
      id: crypto.randomUUID(),
      order: slides.length,
      layout: 'single',
      content: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: '新頁面' }] }] },
    });
    set({ deck: { ...deck, slides }, index: slides.length - 1 });
  },
  deleteSlide: () => {
    const { deck, index } = get();
    if (!deck) return;
    const slides = deck.slides.filter((_: any, i: number) => i !== index).map((s: any, i: number) => ({ ...s, order: i }));
    set({ deck: { ...deck, slides }, index: Math.max(0, index - 1) });
  },
}));
