import type { FaqItem } from '@/types';

export const faqs: FaqItem[] = [
  {
    id: 'ai-only',
    question: 'Do you only build AI products?',
    answer:
      'No. I’m equally comfortable in standard full-stack engineering — REST API design, database modeling, authentication, payment integrations and deployment infrastructure. AI is an edge I add on top of solid fundamentals, not a replacement for them.',
  },
  {
    id: 'stack',
    question: 'What stack do you work in?',
    answer:
      'Python, Django and Django REST Framework or Node.js on the backend, with PostgreSQL. React.js, Next.js and React Native on the frontend, in JavaScript or TypeScript. Deployment and storage on AWS, with WebSockets via Daphne and Redis where real-time updates are needed.',
  },
  {
    id: 'production',
    question: 'Are your AI systems production-ready or prototypes?',
    answer:
      'Production. The RAG pipelines, chatbots, voice agents and call agents I build are running inside real businesses — which means retries, logging, cost control and failure handling, not just a working happy path.',
  },
  {
    id: 'integrations',
    question: 'Which third-party services have you integrated?',
    answer:
      'Stripe (Payments, Connect and Identity), Twilio, the WhatsApp Business API, the Facebook and Instagram Graph APIs, Google APIs, Slack APIs, DocuSign and SendGrid — all in production systems.',
  },
  {
    id: 'remote',
    question: 'Do you work remotely with international clients?',
    answer:
      'Yes. I’m based in Sheikhupura, Pakistan (PKT, UTC+5) and work remotely worldwide. I currently work remotely full-time at FalconXoft and coordinate across time zones daily.',
  },
];
