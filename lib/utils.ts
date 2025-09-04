import { randomUUID } from 'crypto';
import fs from 'fs';
import path from 'path';

export function ensureUploadDir() {
  const dir = path.join(process.cwd(), 'public', 'uploads');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function simpleToken() {
  return randomUUID().slice(0, 12);
}
