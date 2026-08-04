import type { NavItem } from '@/types';

/** Primary navigation. `#anchor` entries scroll to a home-page section; when
 *  the user is on another route, Header routes to `/` first (see useAnchorNav). */
export const navItems: NavItem[] = [
  { label: 'HOME', href: '/' },
  { label: 'WORKS', href: '#workScroll' },
  { label: 'SERVICES', href: '#serviceScroll' },
  { label: 'ABOUT', href: '#aboutScroll' },
  {
    label: 'PROJECTS',
    href: '/projects',
    children: [
      { label: 'ALL PROJECTS', href: '/projects' },
      { label: 'GRID 2', href: '/projects?layout=grid-2' },
      { label: 'GRID 3', href: '/projects?layout=grid-3' },
    ],
  },
  { label: 'CONTACT', href: '#contactScroll' },
];

/** The mobile menu shows a shorter list, matching the template. */
export const mobileNavItems: NavItem[] = [
  { label: 'Works', href: '#workScroll' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '#aboutScroll' },
  { label: 'Services', href: '#serviceScroll' },
  { label: 'Contact', href: '#contactScroll' },
];

export const footerNav: NavItem[] = [
  { label: 'About', href: '#aboutScroll' },
  { label: 'Works', href: '#workScroll' },
  { label: 'Services', href: '#serviceScroll' },
  { label: 'Contact', href: '#contactScroll' },
];
