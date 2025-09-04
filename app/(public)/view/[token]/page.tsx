import { prisma } from '@/lib/db';
import DeckViewer from '@/components/viewer/DeckViewer';

export const dynamic = 'force-dynamic';

export default async function PublicViewPage({ params, searchParams }: { params: { token: string }, searchParams: { print?: string } }) {
  const byShare = await prisma.deck.findFirst({
    where: { shareToken: params.token },
    include: { slides: { orderBy: { order: 'asc' } } },
  });

  const deck = byShare || await prisma.deck.findUnique({
    where: { id: params.token },
    include: { slides: { orderBy: { order: 'asc' } } },
  });

  if (!deck) return <div className="p-6">無此簡報</div>;
  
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
  
  const print = searchParams?.print === '1';
  return <DeckViewer deck={parsedDeck} print={print} />;
}
