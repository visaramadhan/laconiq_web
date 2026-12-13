import { useEffect, useState } from 'react';

/**
 * Routing ringan berbasis hash tanpa dependency.
 *
 * - `#/portofolio` → route `/portofolio` (halaman khusus).
 * - `#masalah-solusi`, `#harga`, dst. → route `''` (tetap halaman beranda,
 *   dan browser otomatis menggulir ke anchor terkait).
 *
 * Hash dipilih (bukan path) agar deep-link tetap bekerja di hosting statis
 * (Vercel) tanpa perlu konfigurasi rewrite.
 */
function readRoute(): string {
  const hash = window.location.hash.replace(/^#/, '');
  return hash.startsWith('/') ? hash : '';
}

export function useHashRoute(): string {
  const [route, setRoute] = useState<string>(readRoute);

  useEffect(() => {
    const handleChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', handleChange);
    return () => window.removeEventListener('hashchange', handleChange);
  }, []);

  return route;
}
