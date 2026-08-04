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

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  miniImage?: string;
  background: string;
  items: string[];
}

export interface ProcessStep {
  id: string;
  title: string;
  /** Explicit line break position in the title, as the template has. */
  titleBreakAfter?: number;
  description: string;
  icon: string;
  numeral: string;
}

export interface ExperienceItem {
  role: string;
  years: string;
}

export interface TechItem {
  name: string;
  proficiency: number;
  logo: string;
}

export interface Brand {
  name: string;
  logo: string;
  width: number;
  height: number;
  url?: string;
}

export interface AwardTally {
  platform: string;
  count: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

export interface FeaturedTemplate {
  id: string;
  name: string;
  category: string;
  /** Shown where the template shelf showed a price: "Live", "In development". */
  status: string;
  image: string;
  url: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  /** Keyed by billing period so the tabs read from one object. */
  price: Record<BillingPeriod, string>;
  description: string;
  features: string[];
  /** Visual variant from the template: default | highlight | contrast. */
  variant: 'default' | 'highlight' | 'contrast';
}

export type BillingPeriod = 'monthly' | 'annual';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  description: string;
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

export interface Accent {
  id: string;
  label: string;
  hex: string;
}
