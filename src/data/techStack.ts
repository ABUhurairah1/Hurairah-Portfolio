export type TechIconKey =
  | 'react'
  | 'nextjs'
  | 'typescript'
  | 'tailwind'
  | 'react-native'
  | 'gsap'
  | 'python'
  | 'django'
  | 'drf'
  | 'fastapi'
  | 'nodejs'
  | 'nestjs'
  | 'postgresql'
  | 'redis'
  | 'mongodb'
  | 'pgvector'
  | 'openai'
  | 'rag'
  | 'voice-ai'
  | 'whatsapp'
  | 'aws'
  | 'docker'
  | 'nginx'
  | 'stripe'
  | 'twilio'
  | 'github';

export interface TechItem {
  name: string;
  icon: TechIconKey;
}

export interface TechCategory {
  index: string;
  label: string;
  items: TechItem[];
}

export const techStack: TechCategory[] = [
  {
    index: '01',
    label: 'Frontend & Mobile',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'React Native', icon: 'react-native' },
      { name: 'GSAP', icon: 'gsap' },
    ],
  },
  {
    index: '02',
    label: 'Backend & APIs',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' },
      { name: 'Django REST Framework', icon: 'drf' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'NestJS', icon: 'nestjs' },
    ],
  },
  {
    index: '03',
    label: 'Databases & Cache',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Redis', icon: 'redis' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'pgvector', icon: 'pgvector' },
    ],
  },
  {
    index: '04',
    label: 'AI & Automation',
    items: [
      { name: 'OpenAI / LLMs', icon: 'openai' },
      { name: 'RAG Pipelines', icon: 'rag' },
      { name: 'Voice AI', icon: 'voice-ai' },
      { name: 'WhatsApp API', icon: 'whatsapp' },
    ],
  },
  {
    index: '05',
    label: 'Cloud & Integrations',
    items: [
      { name: 'AWS', icon: 'aws' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Nginx', icon: 'nginx' },
      { name: 'Stripe', icon: 'stripe' },
      { name: 'Twilio', icon: 'twilio' },
      { name: 'GitHub', icon: 'github' },
    ],
  },
];
