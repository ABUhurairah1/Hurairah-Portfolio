import type { TechIconKey } from '@/data/techStack';

interface TechIconProps {
  name: TechIconKey;
  size?: number;
}

/**
 * Crisp 16x16 inline SVG brand & technology marks.
 * Zero external requests, zero extra packages, inherits currentColor cleanly.
 */
export function TechIcon({ name, size = 16 }: TechIconProps) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    className: 'ts-icon',
  };

  switch (name) {
    case 'react':
    case 'react-native':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 15.5V8.5l8 10" />
          <path d="M15 8.5v4.5" />
        </svg>
      );
    case 'typescript':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 11.5h5M10 11.5v5.5" />
          <path d="M16.8 12.2a1.7 1.7 0 0 0-2.6.8c0 1.4 2.8 1.2 2.8 2.7a1.8 1.8 0 0 1-3 .9" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg {...props}>
          <path d="M12 6c-2.6 0-4.2 1.3-4.8 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3 1 1 2.1 2.1 4.6 2.1 2.6 0 4.2-1.3 4.8-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3C15.6 7.1 14.5 6 12 6Z" />
          <path d="M7.2 12.2c-2.6 0-4.2 1.3-4.8 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3 1 1 2.1 2.1 4.6 2.1 2.6 0 4.2-1.3 4.8-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3-1-1-2.1-2.1-4.6-2.1Z" />
        </svg>
      );
    case 'gsap':
      return (
        <svg {...props}>
          <path d="M13 3L4.5 13.5H12L11 21l8.5-10.5H12L13 3Z" />
        </svg>
      );
    case 'python':
      return (
        <svg {...props}>
          <path d="M12 3c-3.5 0-4 1.5-4 3.2V8.5h4.5v1H6.5C4.5 9.5 3 10.8 3 13s1.2 3.5 3.2 3.5H8v-2c0-1.6 1.3-3 3-3h4.5c1.4 0 2.5-1.1 2.5-2.5V6.2C18 4.2 16 3 12 3Z" />
          <path d="M12 21c3.5 0 4-1.5 4-3.2v-2.3h-4.5v-1h6c2 0 3.5-1.3 3.5-3.5s-1.2-3.5-3.2-3.5H16v2c0 1.6-1.3 3-3 3H8.5C7.1 12.5 6 13.6 6 15v2.8C6 19.8 8 21 12 21Z" />
          <circle cx="10" cy="6" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14" cy="18" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'django':
      return (
        <svg {...props}>
          <path d="M11 4v12.5c0 2.3-1.4 3.5-3.8 3.5-1.5 0-2.7-.8-2.7-2.4 0-1.5 1.1-2.4 2.7-2.4.8 0 1.3.2 1.8.5" />
          <path d="M15.5 9.5v8.2c0 2-.9 3.1-2.5 3.6" />
          <circle cx="15.5" cy="6" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'drf':
      return (
        <svg {...props}>
          <path d="M8 7L3 12l5 5" />
          <path d="M16 7l5 5-5 5" />
          <path d="M13.5 5l-3 14" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M13 6.5L8.5 13h4l-1.5 4.5 4.5-6.5h-4L13 6.5Z" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg {...props}>
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5Z" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </svg>
      );
    case 'nestjs':
      return (
        <svg {...props}>
          <path d="M12 3c4.5 0 8.5 3.4 8.5 8.5 0 4.8-3.8 9.5-9.5 9.5-3.5 0-6.5-1.8-7.5-4.5 1.8.8 3.8.5 5-.7-2.8-.6-4.5-2.7-4.5-5.3 0-4 3.5-7.5 8-7.5Z" />
          <circle cx="13.5" cy="10.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" />
          <path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
          <path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
        </svg>
      );
    case 'redis':
      return (
        <svg {...props}>
          <path d="M12 4L3.5 8.2 12 12.4l8.5-4.2L12 4Z" />
          <path d="M3.5 12.2L12 16.4l8.5-4.2" />
          <path d="M3.5 16.2L12 20.4l8.5-4.2" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg {...props}>
          <path d="M12 2.5C8.5 7 7 10.5 7 13.8c0 3 2.2 5.4 5 6.2 2.8-.8 5-3.2 5-6.2 0-3.3-1.5-6.8-5-11.3Z" />
          <path d="M12 9v12.5" />
        </svg>
      );
    case 'pgvector':
      return (
        <svg {...props}>
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="6" r="2" />
          <circle cx="12" cy="18" r="2" />
          <path d="M7.8 6.8L16.2 6.8M7 7.8l4 8.4M17 7.8l-4 8.4" />
        </svg>
      );
    case 'openai':
      return (
        <svg {...props}>
          <path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z" />
        </svg>
      );
    case 'rag':
      return (
        <svg {...props}>
          <path d="M4 6.5h9M4 12h6M4 17.5h9" />
          <circle cx="16.5" cy="12" r="3.5" />
          <path d="M19 14.5L21 16.5" />
        </svg>
      );
    case 'voice-ai':
      return (
        <svg {...props}>
          <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg {...props}>
          <path d="M20 11.5a8.4 8.4 0 0 1-12.5 7.3L3.5 20l1.2-3.8A8.4 8.4 0 1 1 20 11.5Z" />
          <path d="M9.5 9.5c.3 2 2 3.7 4 4" />
        </svg>
      );
    case 'aws':
      return (
        <svg {...props}>
          <path d="M6.5 14.5h11a3.5 3.5 0 0 0 .5-6.9A5.2 5.2 0 0 0 8 6.5a4 4 0 0 0-1.5 8Z" />
          <path d="M5 18c4.2 2.2 9.8 2.2 14 0" />
        </svg>
      );
    case 'docker':
      return (
        <svg {...props}>
          <rect x="6" y="9" width="3" height="3" />
          <rect x="10" y="9" width="3" height="3" />
          <rect x="14" y="9" width="3" height="3" />
          <rect x="10" y="5" width="3" height="3" />
          <path d="M3 13.5h17.5c-.6 4-3.7 6-8.5 6-5.2 0-8.6-2.2-9-6Z" />
        </svg>
      );
    case 'nginx':
      return (
        <svg {...props}>
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5Z" />
          <path d="M9 15.5v-7l6 7v-7" />
        </svg>
      );
    case 'stripe':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3 10h18" />
          <path d="M7.5 15h3.5" />
        </svg>
      );
    case 'twilio':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" />
          <circle cx="9.2" cy="9.2" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="14.8" cy="9.2" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="9.2" cy="14.8" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="14.8" cy="14.8" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'github':
      return (
        <svg {...props}>
          <path d="M9 19c-4 1.2-4-2-5.5-2.5m11 4.5v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.2-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6.3 2.9 5.3 3.2 5.3 3.2a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 4 9.6c0 4.7 2.8 5.7 5.5 6a2.8 2.8 0 0 0-.8 2.2V21" />
        </svg>
      );
  }
}
