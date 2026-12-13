import {
  FEATURED_PROJECT_BASES,
  PORTFOLIO_PROJECT_BASES,
  REGULAR_PROJECT_BASES,
  type PortfolioProjectBase,
} from './portfolioProjects';

export type { PortfolioProjectBase };

export interface PortfolioProject extends PortfolioProjectBase {
  /** URL screenshot, urut sesuai nama file. Diisi otomatis. */
  images: string[];
}

/**
 * Semua file .png di bawah `src/components/portofolio` dimuat otomatis
 * sebagai URL oleh Vite, dikelompokkan per folder proyek. Menambah screenshot
 * baru cukup dengan menaruh file di folder proyek — tanpa mengubah kode.
 */
const imageModules = import.meta.glob('../components/portofolio/**/*.png', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const IMAGES_BY_FOLDER: Record<string, string[]> = {};
for (const [key, url] of Object.entries(imageModules)) {
  const segments = key.split('/');
  const folder = segments[segments.length - 2];
  if (!folder) continue;
  (IMAGES_BY_FOLDER[folder] ??= []).push(url);
}
for (const list of Object.values(IMAGES_BY_FOLDER)) {
  list.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
}

function withImages(base: PortfolioProjectBase): PortfolioProject {
  return { ...base, images: base.folder ? IMAGES_BY_FOLDER[base.folder] ?? [] : [] };
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = PORTFOLIO_PROJECT_BASES.map(withImages);

export const FEATURED_PROJECTS: PortfolioProject[] = FEATURED_PROJECT_BASES.map(withImages);
export const REGULAR_PROJECTS: PortfolioProject[] = REGULAR_PROJECT_BASES.map(withImages);

export const PORTFOLIO_TOTAL_SCREENSHOTS = PORTFOLIO_PROJECTS.reduce(
  (total, project) => total + project.images.length,
  0
);

export const PORTFOLIO_TOTAL_CATEGORIES = new Set(
  PORTFOLIO_PROJECTS.map((project) => project.category.id)
).size;
