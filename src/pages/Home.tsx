import { useRef } from 'react';
import { Seo } from '@/components/Seo';
import { site, socials } from '@/data/site';
import { useGsapReveal } from '@/hooks/useGsapReveal';
import { Hero } from '@/components/home/Hero/Hero';
import { SelectedWork } from '@/components/home/SelectedWork/SelectedWork';
import { FeaturedTemplates } from '@/components/home/FeaturedTemplates/FeaturedTemplates';
import { Services } from '@/components/home/Services/Services';
import { Process } from '@/components/home/Process/Process';
import { AboutMe } from '@/components/home/AboutMe/AboutMe';
import { TechStack } from '@/components/home/TechStack/TechStack';
import { Awards } from '@/components/home/Awards/Awards';
import { Testimonials } from '@/components/home/Testimonials/Testimonials';
import { Pricing } from '@/components/home/Pricing/Pricing';
import { Faq } from '@/components/home/Faq/Faq';
import { ContactCta } from '@/components/home/ContactCta/ContactCta';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  description: site.description,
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
    'Django',
    'Django REST Framework',
    'React',
    'Next.js',
    'React Native',
    'Node.js',
    'PostgreSQL',
    'RAG Systems',
    'AI Voice Agents',
    'AWS',
  ],
  sameAs: socials.filter((social) => social.url.startsWith('http')).map((social) => social.url),
};

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGsapReveal(containerRef);

  return (
    <div ref={containerRef}>
      <Seo title={site.title} description={site.description} path="/" jsonLd={personJsonLd} />

      <Hero />
      <SelectedWork />
      <FeaturedTemplates />
      <Services />
      <Process />
      <AboutMe />
      <TechStack />
      {/* <Brands /> — re-enable once src/data/brands.ts has real client logos. */}
      <Awards />
      <Testimonials />
      <Pricing />
      <Faq />
      <ContactCta />
    </div>
  );
}
