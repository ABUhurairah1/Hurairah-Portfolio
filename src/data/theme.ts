import type { Accent } from '@/types';

/** The eight accent swatches.
 *  The template identified these positionally (`:nth-child`) with no data
 *  attribute and no label; here each one is explicit, so the colour panel can
 *  render real `aria-label`s and the values stay in sync with tokens.css. */
export const ACCENTS: Accent[] = [
  { id: 'color-primary-1', label: 'Green', hex: '#07c42c' },
  { id: 'color-primary-2', label: 'Yellow', hex: '#f8c736' },
  { id: 'color-primary-3', label: 'Orange', hex: '#f5772e' },
  { id: 'color-primary-4', label: 'Sky blue', hex: '#2ac6f8' },
  { id: 'color-primary-5', label: 'Lime', hex: '#8dca37' },
  { id: 'color-primary-6', label: 'Violet', hex: '#6c34fa' },
  { id: 'color-primary-7', label: 'Red', hex: '#f14444' },
  { id: 'color-primary-8', label: 'Pink', hex: '#e14392' },
];

export const DEFAULT_ACCENT = ACCENTS[0].id;
export const ACCENT_STORAGE_KEY = 'accent-color';
