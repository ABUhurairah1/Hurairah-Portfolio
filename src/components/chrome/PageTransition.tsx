import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { scrollTo } from '@/utils/scroll';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './PageTransition.css';

interface PageTransitionProps {
  outlet: ReactNode;
}

function labelForPath(pathname: string): string {
  if (pathname === '/') return 'HOME';
  if (pathname === '/projects') return 'PROJECTS';
  if (pathname === '/services') return 'SERVICES';
  if (pathname === '/about') return 'ABOUT';
  if (pathname === '/contact') return 'CONTACT';
  if (pathname.startsWith('/projects/')) {
    return pathname
      .replace('/projects/', '')
      .replace(/-/g, ' ')
      .toUpperCase();
  }
  return 'LOADING';
}

/**
 * Full-viewport 5-panel GSAP architectural shutter transition.
 * Holds the outgoing page until the shutter fully covers the screen, swaps to
 * the incoming page while covered (zero flash), then sweeps the panels away.
 */
export function PageTransition({ outlet }: PageTransitionProps) {
  const location = useLocation();
  const reduceMotion = usePrefersReducedMotion();

  const [renderedOutlet, setRenderedOutlet] = useState<ReactNode>(outlet);
  const [active, setActive] = useState(false);
  const [routeLabel, setRouteLabel] = useState(() => labelForPath(location.pathname));

  const prevPathRef = useRef(location.pathname);
  const latestOutletRef = useRef<ReactNode>(outlet);
  const isTransitioningRef = useRef(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Keep latest outlet synced in ref & state outside render
  useEffect(() => {
    latestOutletRef.current = outlet;
    if (!isTransitioningRef.current && location.pathname === prevPathRef.current) {
      setRenderedOutlet(outlet);
    }
  }, [outlet, location.pathname]);

  // Smooth hash scrolling on the same page
  useEffect(() => {
    if (location.pathname === prevPathRef.current && location.hash && !isTransitioningRef.current) {
      const id = requestAnimationFrame(() => scrollTo(location.hash));
      return () => cancelAnimationFrame(id);
    }
  }, [location.hash, location.pathname]);

  // Trigger full-page shutter ONLY when pathname actually changes
  useEffect(() => {
    if (location.pathname === prevPathRef.current) return;
    prevPathRef.current = location.pathname;

    const targetHash = location.hash;

    if (reduceMotion) {
      setRenderedOutlet(latestOutletRef.current);
      if (targetHash) {
        requestAnimationFrame(() => scrollTo(targetHash));
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    const curtain = curtainRef.current;
    const center = centerRef.current;
    const bar = barRef.current;
    if (!curtain || !center || !bar) {
      setRenderedOutlet(latestOutletRef.current);
      return;
    }

    tlRef.current?.kill();
    isTransitioningRef.current = true;
    const panels = curtain.querySelectorAll<HTMLElement>('.pt-panel');
    setRouteLabel(labelForPath(location.pathname));
    setActive(true);

    const tl = gsap.timeline({
      onComplete: () => {
        isTransitioningRef.current = false;
        setActive(false);
        ScrollTrigger.refresh();
      },
    });
    tlRef.current = tl;

    // Phase 1: 5 obsidian shutters sweep up to cover the viewport
    tl.set(panels, { transformOrigin: 'bottom center', scaleY: 0 })
      .set(center, { opacity: 0, y: 10 })
      .set(bar, { scaleX: 0, transformOrigin: 'left center' })
      .to(panels, {
        scaleY: 1,
        duration: 0.42,
        stagger: 0.04,
        ease: 'power4.inOut',
      })
      .to(center, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }, '-=0.16')
      .to(bar, { scaleX: 1, duration: 0.28, ease: 'power3.inOut' }, '-=0.14')
      // Phase 2: Swap page cleanly while 100% covered (zero flicker)
      .add(() => {
        setRenderedOutlet(latestOutletRef.current);
        if (targetHash) {
          requestAnimationFrame(() => scrollTo(targetHash));
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      })
      .to({}, { duration: 0.08 })
      // Phase 3: Reveal incoming page as shutters sweep up and away
      .to(center, { opacity: 0, y: -10, duration: 0.2, ease: 'power2.in' })
      .set(panels, { transformOrigin: 'top center' })
      .to(
        panels,
        {
          scaleY: 0,
          duration: 0.46,
          stagger: 0.04,
          ease: 'power4.inOut',
        },
        '-=0.06'
      );

    return () => {
      tl.kill();
      isTransitioningRef.current = false;
    };
  }, [location.pathname, location.hash, reduceMotion]);

  return (
    <>
      {renderedOutlet}

      <div
        ref={curtainRef}
        className={`pt-curtain ${active ? 'is-active' : ''}`}
        aria-hidden="true"
      >
        <div className="pt-panel" />
        <div className="pt-panel" />
        <div className="pt-panel" />
        <div className="pt-panel" />
        <div className="pt-panel" />
      </div>

      <div
        ref={centerRef}
        className={`pt-center ${active ? 'is-active' : ''}`}
        aria-hidden="true"
      >
        <BrandLogo size="lg" />
        <div className="pt-bar" ref={barRef} />
        <div className="pt-label">{routeLabel}</div>
      </div>
    </>
  );
}
