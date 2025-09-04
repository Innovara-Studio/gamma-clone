import { NextResponse } from 'next/server';
import { renderDeckPdf } from '@/lib/pdf';

export const runtime = 'nodejs';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const url = `${base}/view/${params.id}?print=1`;
  const pdf = await renderDeckPdf(url);
  return new NextResponse(pdf, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="deck-${params.id}.pdf"`,
    },
  });
}
