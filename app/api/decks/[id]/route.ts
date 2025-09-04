import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const deck = await prisma.deck.findUnique({
    where: { id: params.id },
    include: { slides: { orderBy: { order: 'asc' } } },
  });
  if (!deck) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  
  // Parse JSON strings back to objects
  const parsedDeck = {
    ...deck,
    theme: JSON.parse(deck.theme),
    settings: JSON.parse(deck.settings),
    metadata: JSON.parse(deck.metadata),
    slides: deck.slides.map(slide => ({
      ...slide,
      content: JSON.parse(slide.content),
      background: slide.background ? JSON.parse(slide.background) : null,
      transitions: slide.transitions ? JSON.parse(slide.transitions) : null,
    })),
  };
  
  return NextResponse.json(parsedDeck);
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json();
  const { title, theme, settings, slides } = body as {
    title?: string; theme?: any; settings?: any; slides?: any[];
  };

  const deck = await prisma.deck.update({
    where: { id: params.id },
    data: {
      ...(title ? { title } : {}),
      ...(theme ? { theme: JSON.stringify(theme) } : {}),
      ...(settings ? { settings: JSON.stringify(settings) } : {}),
    },
  });

  if (Array.isArray(slides)) {
    await prisma.$transaction([
      prisma.slide.deleteMany({ where: { deckId: deck.id } }),
      ...slides.map((s, idx) =>
        prisma.slide.create({
          data: {
            deckId: deck.id,
            order: idx,
            layout: s.layout || 'single',
            content: JSON.stringify(s.content || { type: 'doc', content: [] }),
            background: s.background ? JSON.stringify(s.background) : null,
            transitions: s.transitions ? JSON.stringify(s.transitions) : null,
            notes: s.notes ?? null,
          },
        })
      ),
    ]);
  }

  const updated = await prisma.deck.findUnique({
    where: { id: params.id },
    include: { slides: { orderBy: { order: 'asc' } } },
  });
  
  // Parse JSON strings back to objects
  const parsedDeck = {
    ...updated,
    theme: JSON.parse(updated!.theme),
    settings: JSON.parse(updated!.settings),
    metadata: JSON.parse(updated!.metadata),
    slides: updated!.slides.map(slide => ({
      ...slide,
      content: JSON.parse(slide.content),
      background: slide.background ? JSON.parse(slide.background) : null,
      transitions: slide.transitions ? JSON.parse(slide.transitions) : null,
    })),
  };
  
  return NextResponse.json(parsedDeck);
}
