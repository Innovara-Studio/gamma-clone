import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { title } = await req.json();

  const deck = await prisma.deck.create({
    data: {
      userId: 'demo-user',
      title: title || '未命名簡報',
      theme: JSON.stringify({
        preset: 'minimal',
        colors: { primary: '#0ea5e9', secondary: '#64748b', background: '#ffffff', text: '#0f172a' },
        typography: { headingFont: 'ui-sans-serif', bodyFont: 'ui-sans-serif', scale: 1.0 },
      }),
      settings: JSON.stringify({ isPublic: false, allowComments: false }),
      metadata: JSON.stringify({ viewCount: 0 }),
      slides: {
        create: [
          {
            order: 0,
            layout: 'hero',
            content: JSON.stringify({
              type: 'doc',
              content: [
                { type: 'heading', attrs: { level: 1 }, content: [{ type: 'text', text: title || '新簡報' }] },
                { type: 'paragraph', content: [{ type: 'text', text: '這是封面頁（Hero）' }] },
              ],
            }),
          },
        ],
      },
    },
  });

  return NextResponse.json({ id: deck.id });
}
