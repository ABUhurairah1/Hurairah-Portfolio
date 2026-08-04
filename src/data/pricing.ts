import type { BillingPeriod, PricingPlan } from '@/types';

/**
 * Engagement models rather than the template's subscription tiers.
 *
 * The two tabs reuse the underlying `monthly` / `annual` ids: `monthly` is a
 * rolling retainer, `annual` a fixed-scope project quote.
 *
 * TODO: the figures below are placeholders. Set your real rates — or replace
 * every price with 'On request' — before you deploy.
 */
export const billingPeriods: {
  id: BillingPeriod;
  label: string;
  note?: string;
}[] = [
  { id: 'monthly', label: 'Monthly retainer' },
  { id: 'annual', label: 'Fixed project' },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'web-build',
    name: 'Web Build',
    price: { monthly: '$1,200', annual: '$2,500' },
    description:
      'A marketing site, dashboard or MVP built properly — API, database and frontend, deployed and handed over.',
    features: [
      'Django/DRF or Node.js backend',
      'React or Next.js frontend',
      'PostgreSQL schema design',
      'Authentication & user roles',
      'Deployment on AWS',
    ],
    variant: 'default',
  },
  {
    id: 'product-build',
    name: 'Product Build',
    price: { monthly: '$2,400', annual: '$6,000' },
    description:
      'A full application with the integrations that make it commercial — payments, messaging and real-time updates.',
    features: [
      'Everything in Web Build',
      'Stripe payments & Connect',
      'Twilio / WhatsApp messaging',
      'WebSockets via Daphne & Redis',
      'React Native mobile client',
    ],
    variant: 'highlight',
  },
  {
    id: 'ai-systems',
    name: 'AI Systems',
    price: { monthly: '$3,600', annual: '$9,000' },
    description:
      'Production AI on top of a working product: retrieval, conversation and voice, built to be evaluated rather than demoed.',
    features: [
      'RAG pipeline & vector store',
      'Chatbot or assistant',
      'Inbound/outbound voice agents',
      'Natural-language actions',
      'Monitoring & cost control',
    ],
    variant: 'contrast',
  },
];

/** Suffix shown next to the price for each engagement model. */
export const periodSuffix: Record<BillingPeriod, string> = {
  monthly: '/month',
  annual: '/project',
};
