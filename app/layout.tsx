import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gamma Clone (MVP)',
  description: 'Simple local-first presentation editor',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <body>{children}</body>
    </html>
  );
}
