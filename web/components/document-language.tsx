'use client';

import { useSearchParams } from 'next/navigation';

export function DocumentLanguage({ children }: { children: React.ReactNode }) {
  const language = useSearchParams()?.get('lang');
  return (
    <html lang={language === 'pt' || language === 'en' ? language : 'es'}>
      <body>{children}</body>
    </html>
  );
}
