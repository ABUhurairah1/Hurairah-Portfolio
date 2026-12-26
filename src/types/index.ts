/** Shared content types. Every `src/data/*` module is typed against these, so
 *  adding content is a one-object edit with no component changes. */

export interface Project {
  /** URL segment: /projects/:slug */
  slug: string;
  title: string;
  /** Single-line summary used on cards and in meta descriptions. */
  excerpt: string;
  category: string;
  tags: string[];
  /** ISO date — drives ordering and <time datetime>. */
  date: string;
  client?: string;
  role?: string;
  year: string;
  cover: string;
  gallery?: string[];
  /** Paragraphs of the case-study body. */
  body: string[];
  /** Optional pull-quote rendered mid-article. */
  quote?: { text: string; author: string };
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  years: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  /** Route path, or `#anchor` for a section on the home page. */
  href: string;
  children?: { label: string; href: string }[];
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}
