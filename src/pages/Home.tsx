import { useRef } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { site, socials } from '@/data/site';
import { gsap, useGSAP } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import type { LayoutOutletContext } from '@/layouts/RootLayout';
import { Hero } from '@/components/home/Hero/Hero';
import { FeaturedWork } from '@/components/home/FeaturedWork/FeaturedWork';
import { ServicesSimple } from '@/components/home/Services/ServicesSimple';
import { ProcessSimple } from '@/components/home/Process/ProcessSimple';
import { AboutMe } from '@/components/home/AboutMe/AboutMe';
import { FaqSimple } from '@/components/home/Faq/FaqSimple';
import { ContactCta } from '@/components/home/ContactCta/ContactCta';

const homeJsonLd = [
  {
    '@type': 'Person',
    '@id': `${site.url}/#person`,
    name: site.name,
    description: site.description,
    image: `${site.url}/brand/ah-logo.jpg`,
    email: `mailto:${site.email}`,
    url: site.url,
    jobTitle: 'Full-Stack Web & AI Developer',
    telephone: site.phone,
    worksFor: { '@type': 'Organization', name: 'FalconXoft' },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Virtual University of Pakistan',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sheikhupura',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    knowsAbout: [
      'Web Development',
      'Mobile App Development',
      'AI Assistants',
      'AI Voice Agents',
      'RAG Pipelines',
      'Django',
      'React',
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'AWS',
    ],
    sameAs: socials.filter((social) => social.url.startsWith('http')).map((social) => social.url),
  },
  {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.title,
    description: site.description,
    publisher: { '@id': `${site.url}/#person` },
    inLanguage: 'en-US',
  },
];

export default function Home() {
  const { openCommand } = useOutletContext<LayoutOutletContext>();
  const pageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduceMotion) return;

      gsap.utils.toArray<HTMLElement>('.ed-section').forEach((section) => {
        const targets = section.querySelectorAll('.ed-kicker, .ed-display, .ab-statement, .ct-title');
        if (targets.length) {
          gsap.from(targets, {
            opacity: 0,
            y: 32,
            duration: 0.78,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          });
        }

        const rows = section.querySelectorAll('.wk-row, .sv-row, .pr-step, .ab-meta-item, .fq-item');
        if (rows.length) {
          gsap.from(rows, {
            opacity: 0,
            y: 22,
            duration: 0.6,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 76%',
              once: true,
            },
          });
        }
      });
    },
    { scope: pageRef, dependencies: [reduceMotion] }
  );

  return (
    <div ref={pageRef}>
      <Seo title={site.title} description={site.description} path="/" jsonLd={homeJsonLd} />

      <Hero onOpenCommand={openCommand} />
      <FeaturedWork />
      <ServicesSimple />
      <ProcessSimple />
      <AboutMe />
      <FaqSimple />
      <ContactCta />
    </div>
  );
}
