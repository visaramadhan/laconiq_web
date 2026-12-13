/**
 * Generator PDF portofolio LACONIQ.
 *
 * Menghasilkan PDF lengkap (sampul, daftar proyek, detail tiap proyek beserta
 * screenshot dan link demo yang bisa diklik) untuk versi Indonesia & Inggris.
 *
 * Jalankan: npm run portfolio:pdf
 * Output  : public/portofolio-laconiq-id.pdf dan public/portofolio-laconiq-en.pdf
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import sharp from 'sharp';
import {
  FEATURED_PROJECT_BASES,
  REGULAR_PROJECT_BASES,
  type PortfolioProjectBase,
} from '../src/data/portfolioProjects';

type Lang = 'id' | 'en';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, '..');
const portfolioDir = path.join(projectRoot, 'src', 'components', 'portofolio');
const logotypePath = path.join(projectRoot, 'src', 'assets', 'images', 'laconiq-logotype.png');
const outDir = path.join(projectRoot, 'public');

const PAGE = { width: 595.28, height: 841.89, margin: 48 };
const CONTENT_W = PAGE.width - PAGE.margin * 2;
const CONTENT_BOTTOM = PAGE.height - 72;

const C = {
  dark: '#0F172A',
  darker: '#0B1220',
  panel: '#1E293B',
  border: '#334155',
  slate300: '#CBD5E1',
  slate400: '#94A3B8',
  light: '#F8FAFC',
  teal: '#14B8A6',
  green: '#10B981',
};

const FONT = { regular: 'Helvetica', bold: 'Helvetica-Bold' };

const COPY: Record<Lang, Record<string, string>> = {
  id: {
    kicker: 'Portofolio',
    title: 'Karya & Sistem yang Telah Kami Rilis',
    subtitle:
      'Kumpulan produk digital, sistem internal, dan platform yang dibangun LACONIQ bersama klien kami. Setiap proyek dilengkapi link demo yang dapat dicoba langsung.',
    statProjects: 'Proyek',
    statScreenshots: 'Screenshot',
    statCategories: 'Kategori',
    indexTitle: 'Daftar Proyek',
    indexHint: 'Nama proyek dan link demo dapat diklik untuk membuka langsung.',
    demo: 'Link Demo',
    screenshot: 'Screenshot',
    noPreview: 'Screenshot belum tersedia untuk proyek ini.',
    contact: 'WhatsApp +62 851-9606-1964   |   laconiq.id@gmail.com',
    buildGrow: 'Build. Grow. Impact.',
    featured: 'PRODUK UNGGULAN',
    footer: 'LACONIQ  |  Portofolio',
  },
  en: {
    kicker: 'Portfolio',
    title: 'Work & Systems We Have Shipped',
    subtitle:
      'A collection of digital products, internal systems, and platforms LACONIQ has built with our clients. Every project includes a live demo link you can try right away.',
    statProjects: 'Projects',
    statScreenshots: 'Screenshots',
    statCategories: 'Categories',
    indexTitle: 'Project Index',
    indexHint: 'Project names and demo links are clickable.',
    demo: 'Live Demo',
    screenshot: 'Screenshot',
    noPreview: 'No screenshots available for this project yet.',
    contact: 'WhatsApp +62 851-9606-1964   |   laconiq.id@gmail.com',
    buildGrow: 'Build. Grow. Impact.',
    featured: 'FEATURED PRODUCT',
    footer: 'LACONIQ  |  Portfolio',
  },
};

/** Ganti karakter di luar WinAnsi agar font standar PDF tidak menampilkan simbol aneh. */
function sanitize(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u00B7/g, '-')
    .replace(/\u2192/g, '->')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ');
}

function listImages(folder: string | null): string[] {
  if (!folder) return [];
  const dir = path.join(portfolioDir, folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => /\.png$/i.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((file) => path.join(dir, file));
}

async function loadScreenshot(file: string) {
  const { data, info } = await sharp(file)
    .resize({ width: 1400, withoutEnlargement: true })
    .jpeg({ quality: 78 })
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

async function generate(lang: Lang): Promise<string> {
  const copy = COPY[lang];
  const projects: PortfolioProjectBase[] = [...FEATURED_PROJECT_BASES, ...REGULAR_PROJECT_BASES];
  const projectImages = projects.map((project) => listImages(project.folder));
  const totalScreenshots = projectImages.reduce((total, images) => total + images.length, 0);

  const outPath = path.join(outDir, `portofolio-laconiq-${lang}.pdf`);
  const doc = new PDFDocument({ size: 'A4', margin: 0, autoFirstPage: false });
  const stream = fs.createWriteStream(outPath);
  doc.pipe(stream);

  let pageNumber = 0;

  const drawFooter = () => {
    doc.font(FONT.regular).fontSize(8).fillColor(C.slate400);
    doc.text(sanitize(copy.footer), PAGE.margin, PAGE.height - 46, { width: CONTENT_W, align: 'left' });
    doc.text(String(pageNumber), PAGE.margin, PAGE.height - 46, { width: CONTENT_W, align: 'right' });
    doc
      .moveTo(PAGE.margin, PAGE.height - 58)
      .lineTo(PAGE.width - PAGE.margin, PAGE.height - 58)
      .lineWidth(0.5)
      .strokeColor(C.border)
      .stroke();
  };

  const addPage = () => {
    doc.addPage();
    pageNumber += 1;
    doc.rect(0, 0, PAGE.width, PAGE.height).fill(C.dark);
    drawFooter();
  };

  // ---------------------------------------------------------------- Sampul
  addPage();
  doc.rect(0, 0, PAGE.width, 6).fill(C.green);
  doc.image(logotypePath, PAGE.margin, 92, { width: 250 });

  let y = 214;
  doc.font(FONT.bold).fontSize(11).fillColor(C.teal);
  doc.text(sanitize(copy.kicker.toUpperCase()), PAGE.margin, y, { characterSpacing: 2.5 });
  y = doc.y + 14;

  doc.font(FONT.bold).fontSize(34).fillColor(C.light);
  doc.text(sanitize(copy.title), PAGE.margin, y, { width: CONTENT_W, lineGap: 6 });
  y = doc.y + 18;

  doc.font(FONT.regular).fontSize(11.5).fillColor(C.slate300);
  doc.text(sanitize(copy.subtitle), PAGE.margin, y, { width: CONTENT_W - 40, lineGap: 5 });

  const statY = 566;
  const stats: [string, number][] = [
    [copy.statProjects, projects.length],
    [copy.statScreenshots, totalScreenshots],
    [copy.statCategories, new Set(projects.map((p) => p.category.id)).size],
  ];
  stats.forEach(([label, value], index) => {
    const x = PAGE.margin + index * 150;
    doc.font(FONT.bold).fontSize(30).fillColor(C.green);
    doc.text(String(value), x, statY, { width: 130 });
    doc.font(FONT.regular).fontSize(10.5).fillColor(C.slate400);
    doc.text(sanitize(label), x, statY + 38, { width: 130 });
  });

  doc.font(FONT.regular).fontSize(10).fillColor(C.slate400);
  doc.text(sanitize(copy.contact), PAGE.margin, PAGE.height - 120, { width: CONTENT_W, align: 'center' });
  doc.font(FONT.bold).fontSize(10.5).fillColor(C.teal);
  doc.text(sanitize(copy.buildGrow), PAGE.margin, PAGE.height - 100, { width: CONTENT_W, align: 'center' });

  // ----------------------------------------------------------- Daftar proyek
  addPage();
  doc.font(FONT.bold).fontSize(22).fillColor(C.light);
  doc.text(sanitize(copy.indexTitle), PAGE.margin, 72, { width: CONTENT_W });
  doc.font(FONT.regular).fontSize(10).fillColor(C.slate400);
  doc.text(sanitize(copy.indexHint), PAGE.margin, doc.y + 6, { width: CONTENT_W });

  let rowY = doc.y + 22;
  const ROW_H = 52;
  projects.forEach((project, index) => {
    if (rowY + ROW_H > CONTENT_BOTTOM) {
      addPage();
      rowY = 80;
    }
    doc.roundedRect(PAGE.margin, rowY, CONTENT_W, ROW_H - 8, 6).fill(C.panel);

    doc.font(FONT.bold).fontSize(15).fillColor(C.teal);
    doc.text(String(index + 1).padStart(2, '0'), PAGE.margin + 14, rowY + 12, { width: 30 });

    doc.font(FONT.bold).fontSize(12).fillColor(C.light);
    doc.text(sanitize(project.name), PAGE.margin + 50, rowY + 9, { width: CONTENT_W - 220 });

    doc.font(FONT.regular).fontSize(9).fillColor(C.slate400);
    doc.text(sanitize(project.category[lang]), PAGE.margin + 50, rowY + 25, { width: CONTENT_W - 220 });

    const url = sanitize(project.url.replace(/^https?:\/\//, '').replace(/\/$/, ''));
    doc.font(FONT.regular).fontSize(9).fillColor(C.teal);
    doc.text(url, PAGE.margin + CONTENT_W - 190, rowY + 17, { width: 176, align: 'right', link: project.url, underline: false });

    rowY += ROW_H;
  });

  // -------------------------------------------------------- Detail proyek
  for (let index = 0; index < projects.length; index += 1) {
    const project = projects[index];
    const images = projectImages[index];

    addPage();

    // Header band
    doc.rect(0, 0, PAGE.width, 168).fill(C.darker);
    doc.rect(0, 0, PAGE.width, 4).fill(C.green);

    doc.font(FONT.bold).fontSize(9.5).fillColor(C.teal);
    doc.text(sanitize(project.category[lang].toUpperCase()), PAGE.margin, 34, {
      characterSpacing: 1.8,
    });
    if (project.featured) {
      doc.font(FONT.bold).fontSize(8.5).fillColor(C.green);
      doc.text(sanitize(copy.featured), PAGE.margin, 34, { width: CONTENT_W, align: 'right' });
    }

    doc.font(FONT.bold).fontSize(23).fillColor(C.light);
    doc.text(sanitize(project.name), PAGE.margin, 54, { width: CONTENT_W });

    doc.font(FONT.regular).fontSize(11).fillColor(C.slate300);
    doc.text(sanitize(project.title[lang]), PAGE.margin, doc.y + 4, { width: CONTENT_W });

    const demoLabelY = 128;
    doc.font(FONT.regular).fontSize(8.5).fillColor(C.slate400);
    doc.text(sanitize(copy.demo.toUpperCase()), PAGE.margin, demoLabelY, { characterSpacing: 1.2 });

    const demoUrl = sanitize(project.url.replace(/\/$/, ''));
    doc.font(FONT.bold).fontSize(10.5).fillColor(C.teal);
    doc.text(demoUrl, PAGE.margin, demoLabelY + 13, { width: CONTENT_W - 20, link: project.url });

    // Description
    doc.font(FONT.regular).fontSize(10).fillColor(C.slate300);
    doc.text(sanitize(project.description[lang]), PAGE.margin, 190, { width: CONTENT_W, lineGap: 4 });

    // Screenshot grid
    const gap = 14;
    const cellW = (CONTENT_W - gap) / 2;
    const cellH = Math.round(cellW * 0.66);
    const captionH = 16;
    const rowH = cellH + captionH + 12;

    if (images.length === 0) {
      doc.font(FONT.regular).fontSize(10).fillColor(C.slate400);
      doc.text(sanitize(copy.noPreview), PAGE.margin, doc.y + 26, { width: CONTENT_W });
    }

    let column = 0;
    let cellY = doc.y + 26;

    for (let i = 0; i < images.length; i += 1) {
      if (cellY + cellH + captionH > CONTENT_BOTTOM) {
        addPage();
        cellY = 80;
        column = 0;
      }
      const cellX = PAGE.margin + column * (cellW + gap);

      doc.roundedRect(cellX, cellY, cellW, cellH, 5).fill(C.darker);
      doc.roundedRect(cellX, cellY, cellW, cellH, 5).lineWidth(0.6).strokeColor(C.border).stroke();

      const shot = await loadScreenshot(images[i]);
      const scale = Math.min((cellW - 10) / shot.width, (cellH - 10) / shot.height);
      const drawW = shot.width * scale;
      const drawH = shot.height * scale;
      doc.image(shot.data, cellX + (cellW - drawW) / 2, cellY + (cellH - drawH) / 2, {
        width: drawW,
        height: drawH,
      });

      doc.font(FONT.regular).fontSize(8).fillColor(C.slate400);
      doc.text(`${sanitize(copy.screenshot)} ${i + 1}/${images.length}`, cellX, cellY + cellH + 4, {
        width: cellW,
      });

      if (column === 0) {
        column = 1;
      } else {
        column = 0;
        cellY += rowH;
      }
    }
  }

  doc.end();
  await new Promise<void>((resolve, reject) => {
    stream.on('finish', () => resolve());
    stream.on('error', reject);
  });
  return outPath;
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const requested = process.argv[2];
  const langs: Lang[] = requested === 'id' || requested === 'en' ? [requested] : ['id', 'en'];

  for (const lang of langs) {
    const outPath = await generate(lang);
    const sizeMb = (fs.statSync(outPath).size / (1024 * 1024)).toFixed(1);
    // eslint-disable-next-line no-console
    console.log(`OK  ${path.relative(projectRoot, outPath)}  (${sizeMb} MB)`);
  }
}

main().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error);
  process.exitCode = 1;
});
