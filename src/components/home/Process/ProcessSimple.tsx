import { useRef } from 'react';
import { gsap, useGSAP } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import '../EditorialSections.css';

const STEPS = [
  {
    num: '01',
    title: 'Quick Chat & Clear Plan',
    desc: 'Share your goal in plain English. We map out the screens, timeline, and honest cost before a single line of code is written.',
  },
  {
    num: '02',
    title: 'Build With Weekly Previews',
    desc: 'No disappearing for weeks. You get live working previews every week so feedback happens early when changes are fast and easy.',
  },
  {
    num: '03',
    title: 'Launch & Ongoing Support',
    desc: 'Deployed securely, tested across phone and desktop, and handed over cleanly so your business runs it without stress.',
  },
] as const;

export function ProcessSimple() {
  const secRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduceMotion || !railRef.current || !secRef.current) return;
      const isDesktop = window.innerWidth >= 992;

      gsap.to(railRef.current, {
        ...(isDesktop ? { scaleX: 1 } : { scaleY: 1 }),
        ease: 'none',
        scrollTrigger: {
          trigger: secRef.current,
          start: 'top 72%',
          end: 'bottom 78%',
          scrub: 0.45,
        },
      });
    },
    { scope: secRef, dependencies: [reduceMotion] }
  );

  return (
    <section className="ed-section ed-section--tinted" ref={secRef} aria-labelledby="process-heading">
      <div className="container">
        <p className="ed-kicker">How We Work</p>
        <h2 className="ed-display" id="process-heading">
          Simple steps, zero surprises
        </h2>

        <div className="pr-timeline">
          <div className="pr-rail" aria-hidden="true">
            <div className="pr-rail-fill" ref={railRef} />
          </div>

          {STEPS.map((step) => (
            <article className="pr-step" key={step.num}>
              <span className="pr-dot" aria-hidden="true" />
              <div className="pr-big-num" aria-hidden="true">
                {step.num}
              </div>
              <h3 className="pr-step-title">{step.title}</h3>
              <p className="pr-step-desc">{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
