'use client';

export default function SlideList({
  slides,
  currentIndex,
  onPick,
}: {
  slides: { id: string; order: number }[];
  currentIndex: number;
  onPick: (idx: number) => void;
}) {
  return (
    <div className="w-56 border-r p-2 space-y-2 overflow-auto">
      {slides.map((s, idx) => (
        <div
          key={s.id}
          className={`p-2 rounded border cursor-pointer ${idx === currentIndex ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:bg-slate-50'}`}
          onClick={() => onPick(idx)}
        >
          第 {idx + 1} 頁
        </div>
      ))}
    </div>
  );
}
