import type { SocialLink } from '@/types';

/** Single source of truth for identity, contact and social links.
 *  Change these values to rebrand the whole site. */
export const site = {
  name: 'Abu Hurairah',
  /** Used in the hero wordmark and the preloader. Keep it in sync with the
   *  hard-coded copy in the preloader markup in index.html, which has to paint
   *  before this module has been fetched. */
  wordmark: 'ABU HURAIRAH',
  title: 'Abu Hurairah — Full-Stack Web & AI Developer',
  description:
    'Full-stack web and AI developer. I build scalable web and mobile applications with Django, DRF, Node.js, React and Next.js — and the production AI systems that power them: RAG pipelines, chatbots, voice and call agents.',
  email: 'hurairahmughal17@gmail.com',
  phone: '+92 318 9805966',
  location: 'Sheikhupura, Pakistan — open to remote, worldwide',
  /** IANA zone for the header clock. */
  timezone: 'Asia/Karachi',
  timezoneLabel: 'PKT',
  copyright: "© ABU HURAIRAH'S PERSONAL PORTFOLIO",
  availability: 'AVAILABLE FOR WORK',
  year: new Date().getFullYear(),
  /** Absolute origin, used for canonical URLs and JSON-LD. */
  url: import.meta.env.VITE_SITE_URL ?? 'https://abuhurairah.dev',
  roles: ['FULL-STACK DEVELOPER', 'AI ENGINEER', 'SYSTEM ARCHITECT'],
  intro:
    'I build web applications and the AI systems that power them — architecture, backend, frontend and deployment, owned end to end. Systems real businesses run on, not demos.',
} as const;

/** The icon font shipped with the template has no GitHub glyph, so both code
 *  and profile links reuse `icon-globe`; the accessible label carries the
 *  distinction. */
export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    url: 'https://github.com/ABUhurairah1',
    icon: 'icon-globe',
  },
  {
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/abu-hurairah-1236b830a',
    icon: 'icon-globe',
  },
  { label: 'Email', url: `mailto:${site.email}`, icon: 'icon-dou-comments' },
];
