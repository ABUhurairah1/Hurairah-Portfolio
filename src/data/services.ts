import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'ai-systems',
    title: 'AI Systems',
    description:
      'I design and ship production AI from scratch — retrieval pipelines, chatbots, voice agents and outbound call agents that run inside real businesses, with the evaluation and guardrails that keep them dependable.',
    image: 'section/service-1.jpg',
    miniImage: 'section/service-mini-1.jpg',
    background: 'section/bg-service-1.jpg',
    items: [
      'RAG Pipelines',
      'Chatbots & Assistants',
      'Voice & Call Agents',
      'Natural-Language Interfaces',
      'AI Workflow Automation',
    ],
  },
  {
    id: 'full-stack',
    title: 'Full-Stack Development',
    description:
      'Web and mobile applications built end to end. Django and DRF or Node.js on the server, React, Next.js and React Native on the client, PostgreSQL underneath — designed to be extended rather than rewritten.',
    image: 'section/service-2.jpg',
    miniImage: 'section/service-mini-2.jpg',
    background: 'section/bg-service-2.jpg',
    items: [
      'REST API Design',
      'Database Modeling',
      'Authentication Systems',
      'React & Next.js Frontends',
      'React Native Apps',
    ],
  },
  {
    id: 'integrations-cloud',
    title: 'Integrations & Cloud',
    description:
      'The unglamorous half that decides whether a product ships. Payments, messaging and third-party APIs wired in properly, then deployed on AWS with real-time transport where the product needs it.',
    image: 'section/service-3.jpg',
    background: 'section/bg-service-3.jpg',
    items: [
      'Stripe (Payments, Connect, Identity)',
      'Twilio & WhatsApp Business API',
      'Meta, Google & Slack APIs',
      'AWS Hosting, Storage & Deployment',
      'WebSockets (Daphne, Redis)',
    ],
  },
];
