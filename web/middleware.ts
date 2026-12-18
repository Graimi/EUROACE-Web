import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers);
  const lang = request.nextUrl.searchParams.get('lang');
  headers.set(
    'x-euroace-language',
    lang === 'en' || lang === 'pt' ? lang : 'es',
  );
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: [
    '/',
    '/observatorio',
    '/actividades',
    '/publicaciones',
    '/actualidad',
    '/eventos',
    '/analytics',
    '/contacto',
  ],
};
