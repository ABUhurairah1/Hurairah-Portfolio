import type { Stat, Testimonial } from '@/types';

/**
 * Empty on purpose: the template shipped three invented client quotes, and a
 * fabricated testimonial is worse than none at all. The carousel, its nav
 * buttons and the section heading are hidden while this array is empty — add
 * real quotes and the whole block reappears with no component changes.
 *
 * {
 *   id: 'first-name',
 *   name: 'Client Name',
 *   role: 'Role, Company',
 *   avatar: 'section/tes-1.jpg',   // drop a real photo in src/assets/images
 *   quote: 'What they actually said.',
 * }
 */
export const testimonials: Testimonial[] = [];

export const stats: Stat[] = [
  {
    label: 'Projects Shipped',
    value: 7,
    suffix: '+',
    description: 'Platforms and products\nrunning in production',
  },
  {
    label: 'Production AI Systems',
    value: 4,
    suffix: '',
    description: 'RAG, chatbots, voice\nand call agents',
  },
  {
    label: 'Years of Experience',
    value: 2,
    suffix: '+',
    description: 'Full-stack engineering\nand applied AI',
  },
];
