import type { Project } from '@/types';

/**
 * To add a project: append one object below. Nothing else needs to change —
 * the list page, filters, category counts, tag cloud, pagination, detail page,
 * prev/next navigation, sitemap and JSON-LD are all derived from this array.
 *
 * `slug` must be unique and URL-safe; it becomes /projects/<slug>.
 * `featured: true` promotes the project into the home-page "Selected Works"
 * ticker (which shows the first three featured entries).
 *
 * Every entry states only what is verifiable — stack, purpose, live URL. Add
 * outcomes and metrics once you can back them up, and swap `cover`/`gallery`
 * for real screenshots (the paths below still point at template artwork).
 */
export const projects: Project[] = [
  {
    slug: 'gioconda-ai',
    title: 'Gioconda AI',
    excerpt:
      'SaaS automation platform combining WhatsApp and Facebook Graph messaging with inbound/outbound AI phone calls and AI-driven email campaigns.',
    category: 'AI Systems',
    tags: ['AI Agents', 'SaaS', 'Integrations'],
    date: '2025-11-01',
    client: 'FalconXoft',
    role: 'Full-Stack & AI Development',
    year: '2025',
    cover: 'section/work-1.jpg',
    gallery: ['section/work-1.jpg', 'section/award-1.jpg', 'section/award-2.jpg'],
    liveUrl: 'https://gioconda.ai',
    featured: true,
    body: [
      'Gioconda AI is a SaaS automation platform that puts messaging, phone and email on one AI-driven layer. Businesses connect their WhatsApp Business and Facebook accounts, and the platform handles conversations across all of them from a single place.',
      'The calling side covers both directions: inbound calls answered by an AI voice agent, and outbound campaigns that dial from a contact list. Email campaigns run through the same automation model, so a sequence can move between channels without leaving the platform.',
      'It is currently in development. The build spans the messaging integrations, the voice agent pipeline, the campaign engine and the multi-tenant application around them.',
    ],
  },
  {
    slug: 'microxpay',
    title: 'MicroXPay',
    excerpt:
      'Crypto payment gateway for XRP, built with XRPL.py, React and Django REST Framework, with real-time updates over Redis and Daphne.',
    category: 'Web Applications',
    tags: ['Payments', 'Django', 'React'],
    date: '2025-06-01',
    client: 'MicroXPay',
    role: 'Full-Stack Development',
    year: '2025',
    cover: 'section/work-2.jpg',
    gallery: ['section/work-2.jpg', 'section/award-3.jpg', 'section/award-4.jpg'],
    liveUrl: 'https://microxpay.com',
    featured: true,
    body: [
      'MicroXPay is a payment gateway for XRP. Merchants take crypto payments through it the way they would take a card payment — a checkout, a confirmation, a record of what settled.',
      'The backend is Django REST Framework with XRPL.py talking to the XRP Ledger; the frontend is React. Payment state changes on-ledger rather than on a request cycle, so the interface is driven by WebSockets over Redis and Daphne instead of polling.',
      'The hard part of a crypto gateway is not sending a transaction, it is being honest about state: submitted, validated, failed. That distinction shapes both the data model and the UI.',
    ],
  },
  {
    slug: 'wrapmyride',
    title: 'WrapMyRide',
    excerpt:
      'AI vehicle visualizer for dealerships and wrap shops — a customer uploads a photo of their car and previews wrap and colour upgrades instantly.',
    category: 'AI Systems',
    tags: ['AI', 'Computer Vision', 'Web App'],
    date: '2025-03-01',
    client: 'WrapMyRide',
    role: 'Full-Stack & AI Development',
    year: '2025',
    cover: 'section/work-3.jpg',
    gallery: ['section/work-3.jpg', 'section/award-5.jpg', 'section/award-6.jpg'],
    liveUrl: 'https://wrapmyride.ai',
    featured: true,
    body: [
      'WrapMyRide answers the question every wrap shop gets asked before a sale: what would my car actually look like in this. The customer uploads a photo and sees the wrap or colour applied to their own vehicle rather than a stock model.',
      'The work covered the image pipeline, the AI generation layer and the web application dealerships and wrap shops use it through.',
      'It is a sales tool first — which meant the priority throughout was turnaround time and a result the customer trusts enough to order from.',
    ],
  },
  {
    slug: 'ai-powered-erp',
    title: 'AI-Powered ERP',
    excerpt:
      'An ERP system where CRUD operations run through natural-language AI commands instead of forms.',
    category: 'AI Systems',
    tags: ['AI Agents', 'Django', 'ERP'],
    date: '2025-01-15',
    client: 'V5 Gestion',
    role: 'Full-Stack & AI Development',
    year: '2025',
    cover: 'blog/blog-1.jpg',
    gallery: ['blog/blog-1.jpg', 'blog/blog-2.jpg'],
    liveUrl: 'https://erp.v5gestion.com',
    body: [
      'ERP systems fail on adoption more often than on features — the data model is fine, but nobody wants to learn fourteen screens to file one record.',
      'This build puts a natural-language layer over the ERP: users describe what they want, and the AI resolves it into create, read, update and delete operations against the real data model.',
      'The interesting engineering is in the boundary. The language layer proposes; the application still enforces permissions, validation and referential integrity, so a badly phrased instruction cannot corrupt the ledger.',
    ],
  },
  {
    slug: 'safebill',
    title: 'SafeBill',
    excerpt:
      'Secure payments platform with transparent transaction tracking and built-in mediation between parties.',
    category: 'Web Applications',
    tags: ['Payments', 'Django', 'React'],
    date: '2024-10-01',
    client: 'SafeBill',
    role: 'Full-Stack Development',
    year: '2024',
    cover: 'blog/blog-2.jpg',
    gallery: ['blog/blog-2.jpg', 'blog/blog-3.jpg'],
    liveUrl: 'https://safebill.fr',
    body: [
      'SafeBill holds payments between two parties who do not yet have reason to trust each other, and gives both of them the same view of where the money is.',
      'The platform covers transaction tracking end to end and a mediation flow for when a deal is disputed rather than simply completed.',
      'Payment state, permissions and an auditable history of who did what are the core of the system — everything else is interface over those three things.',
    ],
  },
  {
    slug: 'sunfest-cabo',
    title: 'Sunfest Cabo',
    excerpt: 'Booking and hotel management system for a festival and its partner properties.',
    category: 'Web Applications',
    tags: ['Booking', 'Django', 'React'],
    date: '2024-06-01',
    client: 'Sunfest Cabo',
    role: 'Full-Stack Development',
    year: '2024',
    cover: 'blog/blog-3.jpg',
    gallery: ['blog/blog-3.jpg', 'blog/blog-4.jpg'],
    liveUrl: 'https://sunsetfestcabo.com',
    body: [
      'A booking and hotel management system built around an event: guests reserve rooms against dates that only matter for one window in the year.',
      'The build covers the public booking flow and the management side behind it — inventory, reservations and the states a booking moves through.',
      'Availability is the whole problem in a booking system. Getting that model right first is what keeps double-bookings from becoming a support process.',
    ],
  },
  {
    slug: 'petmargroup',
    title: 'PetMarGroup',
    excerpt: 'Corporate website for a professional services company.',
    category: 'Web Applications',
    tags: ['Website', 'Frontend'],
    date: '2024-02-01',
    client: 'PetMarGroup',
    role: 'Web Development',
    year: '2024',
    cover: 'blog/blog-4.jpg',
    gallery: ['blog/blog-4.jpg', 'blog/blog-5.jpg'],
    liveUrl: 'https://petmargroup.com',
    body: [
      'A corporate site for a professional services firm: who they are, what they do, and how to reach them, without anything in the way.',
      'The brief was clarity and speed rather than novelty — a structure that reads on a phone, loads quickly, and stays easy to keep current.',
    ],
  },
];

/** Newest first — the order the list page and sitemap use. */
export const sortedProjects = [...projects].sort((a, b) => b.date.localeCompare(a.date));

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  if (!slug) return undefined;
  return projects.find((p) => p.slug === slug);
}

/** Prev/next within the sorted list, wrapping at the ends. */
export function getAdjacentProjects(slug: string) {
  const index = sortedProjects.findIndex((p) => p.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  const previous = sortedProjects[index - 1];
  const next = sortedProjects[index + 1];
  return { previous, next };
}

/** Categories with live counts — the template hard-coded these. */
export function getCategories(): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const project of projects) {
    counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getTags(): string[] {
  return [...new Set(projects.flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b));
}

export function getFeaturedProjects(): Project[] {
  const featured = projects.filter((p) => p.featured);
  return featured.length > 0 ? featured : sortedProjects.slice(0, 3);
}

export function getRecentProjects(limit = 3): Project[] {
  return sortedProjects.slice(0, limit);
}
