import type { FaqItem } from '@/types';

/** Buyer-friendly FAQ written in plain English for non-technical clients & founders. */
export const faqs: FaqItem[] = [
  {
    id: 'non-tech',
    question: 'Do I need to be technical to work with you?',
    answer:
      'Not at all. Just tell me what problem you want to solve or what your business needs to do. I handle the technical planning, build, and setup — and explain everything in simple language with weekly visual previews.',
  },
  {
    id: 'how-start',
    question: 'How do we get started and how long does a project take?',
    answer:
      'We start with a quick message or call to clarify goals and budget. Smaller websites or AI assistants usually take 1–3 weeks; full web or mobile products take 4–8+ weeks depending on scope. You get a clear timeline before we begin.',
  },
  {
    id: 'pricing',
    question: 'How does pricing work?',
    answer:
      'I offer two flexible options: a fixed-scope project quote (great for launches and MVPs) or ongoing monthly support (great for active products). Share a brief note below and I’ll send a tailored, honest quote with no hidden fees.',
  },
  {
    id: 'integrations',
    question: 'Can you connect to the tools my business already uses?',
    answer:
      'Yes — I regularly connect Stripe (payments), WhatsApp Business, Twilio (phone calls & SMS), Facebook/Instagram, Google tools, Slack, DocuSign, and email platforms so your team stops copying data manually.',
  },
  {
    id: 'remote',
    question: 'Do you work with international clients and different time zones?',
    answer:
      'Yes. I’m based in Pakistan (PKT, UTC+5) and work remotely worldwide every day. I overlap comfortably with European, UK, Middle East, and morning US hours with clear written updates.',
  },
];
