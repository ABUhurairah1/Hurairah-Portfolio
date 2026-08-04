import type { TechItem } from '@/types';

/**
 * The three pillars of the stack, with a self-assessed proficiency figure.
 *
 * NOTE: `logo` still points at the template's Figma/Framer/Webflow artwork —
 * the only app logos that ship with the repo. Drop your own PNGs into
 * `src/assets/images/section/` (Django, React, OpenAI, …) and update the paths.
 */
export const techStack: TechItem[] = [
  { name: 'Django & DRF', proficiency: 95, logo: 'section/app-figma.png' },
  { name: 'React & Next.js', proficiency: 92, logo: 'section/app-framer.png' },
  {
    name: 'AI & RAG Systems',
    proficiency: 90,
    logo: 'section/app-webflow.png',
  },
];
