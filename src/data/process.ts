import type { ProcessStep } from '@/types';

export const processSteps: ProcessStep[] = [
  {
    id: 'scope',
    title: 'Scope the System before writing code',
    titleBreakAfter: 3,
    description:
      'I start with the data model and the flows that matter. Clarifying what the system must do — and what it must never do — is what keeps the build from drifting later.',
    icon: 'item/process-1.png',
    numeral: 'item/S1.svg',
  },
  {
    id: 'build',
    title: 'Build the Backend then the interface',
    titleBreakAfter: 3,
    description:
      'API design, database schema and authentication first, then the React or React Native layer on top. Every integration — payments, messaging, AI — is built against a stable contract.',
    icon: 'item/process-2.png',
    numeral: 'item/S2.svg',
  },
  {
    id: 'ship',
    title: 'Ship to Production and keep it running',
    titleBreakAfter: 3,
    description:
      'Deployment on AWS, real-time transport where it is needed, and a handover your team can maintain. Shipped means running in production, not demoed once.',
    icon: 'item/process-3.png',
    numeral: 'item/S3.svg',
  },
];
