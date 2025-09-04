export default function DeckViewer({
  deck,
  print = false,
}: {
  deck: any;
  print?: boolean;
}) {
  const theme = deck.theme || {};
  return (
    <div
      className={`min-h-screen ${print ? '' : 'p-6'} `}
      style={{
        background: theme.colors?.background || '#ffffff',
        color: theme.colors?.text || '#0f172a',
      }}
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {deck.slides.map((s: any, idx: number) => (
          <div
            key={s.id}
            className="rounded-lg border shadow-sm p-8 bg-white"
            style={{ pageBreakAfter: 'always' }}
          >
            {/* 非編輯環境，直接以簡化渲染（MVP） */}
            <pre className="whitespace-pre-wrap text-sm">
              {JSON.stringify(s.content, null, 2)}
            </pre>
            <div className="text-right text-xs text-slate-400 mt-4">
              第 {idx + 1} 頁
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
