/** Resolves an image path from `src/assets/images` to its built URL(s).
 *
 *  Data modules store plain paths ("section/work-1.jpg") so content stays
 *  readable and portable; Vite still hashes and fingerprints every file
 *  because the globs below are statically analysable.
 *
 *  Raster sources additionally get AVIF and WebP variants generated at build
 *  time by vite-imagetools, which `<Media>` serves through a `<picture>`. SVGs
 *  are left alone — they are already the smallest form of themselves. */
const originals = import.meta.glob('../assets/images/**/*.{jpg,jpeg,png,svg,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const avif = import.meta.glob('../assets/images/**/*.{jpg,jpeg,png}', {
  eager: true,
  query: '?format=avif&quality=78',
  import: 'default',
}) as Record<string, string>;

const webp = import.meta.glob('../assets/images/**/*.{jpg,jpeg,png}', {
  eager: true,
  query: '?format=webp&quality=86',
  import: 'default',
}) as Record<string, string>;

const strip = (key: string) => key.replace('../assets/images/', '');

const byPath = new Map(Object.entries(originals).map(([k, v]) => [strip(k), v]));
const avifByPath = new Map(Object.entries(avif).map(([k, v]) => [strip(k), v]));
const webpByPath = new Map(Object.entries(webp).map(([k, v]) => [strip(k), v]));

/** `img('section/work-1.jpg')` -> '/assets/work-1-a1b2c3.jpg' */
export function img(path: string): string {
  const url = byPath.get(path);
  if (!url) {
    if (import.meta.env.DEV) {
      console.warn(`[assets] no image found for "${path}"`);
    }
    return '';
  }
  return url;
}

export interface ImageSources {
  src: string;
  avif?: string;
  webp?: string;
}

/** Original plus modern formats, for `<picture>`. */
export function imgSources(path: string): ImageSources {
  return {
    src: img(path),
    avif: avifByPath.get(path),
    webp: webpByPath.get(path),
  };
}

/** Every known image path — used by tests and the dev-time asset audit. */
export function imagePaths(): string[] {
  return [...byPath.keys()];
}
