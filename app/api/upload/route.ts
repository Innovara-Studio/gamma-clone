import { NextResponse } from 'next/server';
import { ensureUploadDir } from '@/lib/utils';
import { randomUUID } from 'crypto';
import fs from 'fs/promises';
import path from 'path';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get('file') as File | null;
  if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 });

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const dir = ensureUploadDir();
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase();
  const filename = `${randomUUID()}.${ext}`;
  const filepath = path.join(dir, filename);

  await fs.writeFile(filepath, buffer);
  const url = `/uploads/${filename}`;
  return NextResponse.json({ url });
}
