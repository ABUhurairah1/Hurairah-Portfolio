import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { site } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { gsap, useGSAP } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { HeroOrbitRing } from './HeroOrbitRing';
import './Hero.css';

interface HeroProps {
  onOpenCommand?: () => void;
}

export function Hero({ onOpenCommand }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [hasActiveCard, setHasActiveCard] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduceMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.orb-hero-anim', {
        opacity: 0,
        y: 20,
        duration: 0.72,
        stagger: 0.08,
        clearProps: 'transform',
      });
    },
    { scope: heroRef, dependencies: [reduceMotion] }
  );

  return (
    <section
      className={`orb-hero ${hasActiveCard ? 'has-active-card' : ''}`}
      ref={heroRef}
      aria-labelledby="hero-heading"
    >
      <div className="orb-grid-bg" aria-hidden="true" />
      <HeroOrbitRing onActiveChange={setHasActiveCard} />
      <div className="orb-center-scrim" aria-hidden="true" />

      <div className="container orb-center">
        <div className="orb-pill orb-hero-anim">
          <span className="orb-pill-dot" aria-hidden="true" />
          <span>Full-Stack Web &amp; AI Developer</span>
        </div>

        <h1 id="hero-heading" className="orb-name orb-hero-anim">
          {site.name}
          <span className="orb-name-dot">.</span>
        </h1>

        <p className="orb-desc orb-hero-anim">
          I build scalable web &amp; mobile applications and 24/7 AI assistants that real businesses
          run on every day.
        </p>

        <div className="orb-actions orb-hero-anim">
          <Button href="/contact" variant="primary" magnetic>
            Contact Me
            <ArrowRight size={15} strokeWidth={2} />
          </Button>
          <Button href="/projects" variant="secondary">
            All Projects
          </Button>
          {onOpenCommand && (
            <Button
              variant="ghost"
              iconOnly
              onClick={onOpenCommand}
              aria-label="Open quick command palette"
            >
              <kbd style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>⌘K</kbd>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
