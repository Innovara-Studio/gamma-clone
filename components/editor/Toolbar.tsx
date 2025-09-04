'use client';

export default function Toolbar({
  onAddImage,
  onAddSlide,
  onDeleteSlide,
}: {
  onAddImage: (file: File) => void;
  onAddSlide: () => void;
  onDeleteSlide: () => void;
}) {
  return (
    <div className="flex gap-3 items-center border-b p-2">
      <label className="cursor-pointer text-sm bg-slate-100 px-3 py-1 rounded">
        上傳圖片
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onAddImage(f);
          }}
        />
      </label>
      <button className="text-sm bg-emerald-600 text-white px-3 py-1 rounded" onClick={onAddSlide}>
        新增頁面
      </button>
      <button className="text-sm bg-rose-600 text-white px-3 py-1 rounded" onClick={onDeleteSlide}>
        刪除本頁
      </button>
    </div>
  );
}
