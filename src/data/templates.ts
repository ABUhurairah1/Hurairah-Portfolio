import type { FeaturedTemplate } from '@/types';

/** The home-page carousel, repurposed from the template's paid-template shelf
 *  into the live products these projects became. `status` replaces the price
 *  tag; `url` points at the running site. */
export const featuredTemplates: FeaturedTemplate[] = [
  {
    id: 'gioconda',
    name: 'Gioconda AI',
    category: 'AI Automation SaaS',
    status: 'In development',
    image: 'section/feature-1.jpg',
    url: 'https://gioconda.ai',
  },
  {
    id: 'microxpay',
    name: 'MicroXPay',
    category: 'Crypto Payment Gateway',
    status: 'Live',
    image: 'section/feature-2.jpg',
    url: 'https://microxpay.com',
  },
  {
    id: 'wrapmyride',
    name: 'WrapMyRide',
    category: 'AI Vehicle Visualizer',
    status: 'Live',
    image: 'section/work-5.jpg',
    url: 'https://wrapmyride.ai',
  },
  {
    id: 'safebill',
    name: 'SafeBill',
    category: 'Secure Payments Platform',
    status: 'Live',
    image: 'section/work-6.jpg',
    url: 'https://safebill.fr',
  },
];
