import type { AwardTally } from '@/types';

/**
 * The template's "Awards" section, repurposed as a tally of what has actually
 * been shipped — no invented award wins. The section heading and strapline
 * live in `components/home/Awards/Awards.tsx`.
 */
export const awardIntro =
  'Everything I build is measured the same way: is it running in production, and does the team behind it still understand it six months later. These are the systems that cleared that bar.';

export const awards: AwardTally[] = [
  { platform: 'Web & Mobile Apps', count: 7 },
  { platform: 'Production AI Systems', count: 4 },
  { platform: 'Third-Party Integrations', count: 10 },
];

/** Derived, so the headline can never drift from the list. */
export const totalAwards = awards.reduce((sum, a) => sum + a.count, 0);

/** The six stacked covers animated by the flip-image timeline.
 *  Replace with real project screenshots when you have them. */
export const awardImages = [
  'section/award-1.jpg',
  'section/award-2.jpg',
  'section/award-3.jpg',
  'section/award-4.jpg',
  'section/award-5.jpg',
  'section/award-6.jpg',
];
