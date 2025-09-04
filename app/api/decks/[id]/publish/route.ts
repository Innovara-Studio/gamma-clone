import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';
import { simpleToken } from '@/lib/utils';

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const token = simpleToken();
  const deck = await prisma.deck.update({
    where: { id: params.id },
    data: {
      shareToken: token,
      settings: JSON.stringify({ isPublic: true, allowComments: false }),
    },
  });
  return NextResponse.json({ token: deck.shareToken });
}
