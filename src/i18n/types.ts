export type Lang = 'id' | 'en';

/** Teks dua bahasa (Indonesian / English). */
export interface LS {
  id: string;
  en: string;
}

/** Daftar teks dua bahasa. */
export interface LSL {
  id: string[];
  en: string[];
}
